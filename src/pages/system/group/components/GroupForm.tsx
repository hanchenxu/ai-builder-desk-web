import {
  ModalForm,
  ProFormText,
  ProFormTreeSelect,
} from '@ant-design/pro-components';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import type { FC, ReactElement } from 'react';
import {
  createConstant,
  updateConstant,
} from '@/services/ai-builder-desk-backend/constant';
import { GROUP_TREE_QUERY_KEY, toTreeSelectData } from '../tree';

interface GroupFormProps {
  trigger: ReactElement;
  /** 当前整树（构造父组织选择器） */
  tree: API.ConstantTreeItem[];
  /** 编辑目标；缺省为新增 */
  record?: API.ConstantItem;
  /** 新增子组织时预选的父节点 id */
  presetPid?: number;
}

interface GroupFormValues {
  data_value: string;
  pid?: number;
}

/**
 * 组织新增/编辑共用弹窗（组织管理固定 business_code=GROUP、business_source=0，
 * data_key 留空由后端自动编号）。包络错误（40300/40902 等）由全局
 * errorHandler toast，这里只在成功时提示。
 */
const GroupForm: FC<GroupFormProps> = ({
  trigger,
  tree,
  record,
  presetPid,
}) => {
  const queryClient = useQueryClient();
  const [messageApi, contextHolder] = message.useMessage();

  const isEdit = record !== undefined;
  // 编辑改父时排除自身及子树；顶级选项 value=0 对齐后端哨兵值
  const parentOptions = [
    { value: 0, title: '顶级组织', children: [] },
    ...toTreeSelectData(tree, record?.id),
  ];

  const { mutateAsync: run, isPending: loading } = useMutation({
    mutationFn: async (values: GroupFormValues) => {
      const pid = values.pid ?? 0;
      if (isEdit) {
        return updateConstant(
          { constant_id: record.id },
          { data_value: values.data_value, pid },
        );
      }
      return createConstant({
        business_code: 'GROUP',
        business_source: '0',
        data_value: values.data_value,
        pid,
      });
    },
    onSuccess: () => {
      messageApi.success(isEdit ? '保存成功' : '新增成功');
      queryClient.invalidateQueries({ queryKey: GROUP_TREE_QUERY_KEY });
    },
  });

  return (
    <>
      {contextHolder}
      <ModalForm
        title={
          isEdit
            ? `编辑组织「${record.data_value}」`
            : presetPid
              ? '新增子组织'
              : '新增组织'
        }
        width="420px"
        trigger={trigger}
        // destroyOnHidden（v6）：关闭即卸载表单，initialValues 重新生效
        modalProps={{ okButtonProps: { loading }, destroyOnHidden: true }}
        initialValues={
          isEdit
            ? { data_value: record.data_value, pid: record.pid }
            : { pid: presetPid ?? 0 }
        }
        onFinish={async (values: GroupFormValues) => {
          try {
            await run(values);
            return true;
          } catch {
            return false;
          }
        }}
      >
        <ProFormText
          name="data_value"
          label="组织名称"
          placeholder="如 研发中心"
          rules={[{ required: true, message: '组织名称为必填项' }]}
        />
        <ProFormTreeSelect
          name="pid"
          label="父组织"
          placeholder="选择上级组织"
          allowClear
          fieldProps={{ treeDefaultExpandAll: true, treeData: parentOptions }}
        />
      </ModalForm>
    </>
  );
};

export default GroupForm;
