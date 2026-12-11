import {
  ModalForm,
  ProFormDigit,
  ProFormText,
  ProFormTreeSelect,
} from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { message } from 'antd';
import type { FC } from 'react';
import {
  createCaseDirectory,
  updateCaseDirectory,
} from '@/services/ai-builder-desk-backend/caseDirectory';
import { toTreeSelectData } from '../tree';

interface DirectoryFormProps {
  libraryId: number;
  tree: API.CaseDirectoryTreeItem[];
  trigger: React.ReactElement;
  values?: API.CaseDirectoryItem;
  presetPid?: number;
  onOk?: () => void;
}

/** 新增/编辑目录：父节点用 TreeSelect（编辑时排除自身子树，后端防环兜底）。
 * 包络错误（40911 重名 / 40411 父节点无效）由全局 errorHandler toast。
 */
const DirectoryForm: FC<DirectoryFormProps> = ({
  libraryId,
  tree,
  trigger,
  values,
  presetPid,
  onOk,
}) => {
  const [messageApi, contextHolder] = message.useMessage();
  const isEdit = Boolean(values);

  const { mutateAsync: run, isPending } = useMutation({
    mutationFn: async (
      body: API.CaseDirectoryBody | API.CaseDirectoryUpdateBody,
    ) => {
      if (values) {
        return updateCaseDirectory(
          { directory_id: values.id },
          body as API.CaseDirectoryUpdateBody,
        );
      }
      return createCaseDirectory(body as API.CaseDirectoryBody);
    },
    onSuccess: () => {
      messageApi.success(isEdit ? '目录已更新' : '目录已创建');
      onOk?.();
    },
  });

  const initialValues = values
    ? { name: values.name, pid: values.pid, sort: values.sort }
    : { pid: presetPid ?? 0, sort: 0 };

  return (
    <>
      {contextHolder}
      <ModalForm
        title={isEdit ? '编辑目录' : '新增目录'}
        width="480px"
        trigger={trigger}
        modalProps={{
          okButtonProps: { loading: isPending },
          destroyOnClose: true,
        }}
        initialValues={initialValues}
        onFinish={async (value) => {
          try {
            if (values) {
              await run(value as API.CaseDirectoryUpdateBody);
            } else {
              await run({
                ...value,
                library_id: libraryId,
              } as API.CaseDirectoryBody);
            }
            return true;
          } catch {
            return false;
          }
        }}
      >
        <ProFormText
          name="name"
          label="目录名称"
          placeholder="如 登录模块"
          rules={[{ required: true, message: '目录名称为必填项' }]}
        />
        <ProFormTreeSelect
          name="pid"
          label="父目录"
          placeholder="不选则为根目录"
          allowClear
          fieldProps={{
            treeData: [
              { title: '根目录', value: 0 },
              ...toTreeSelectData(tree, values?.id),
            ],
          }}
        />
        <ProFormDigit
          name="sort"
          label="排序"
          initialValue={0}
          min={-9999}
          fieldProps={{ precision: 0 }}
        />
      </ModalForm>
    </>
  );
};

export default DirectoryForm;
