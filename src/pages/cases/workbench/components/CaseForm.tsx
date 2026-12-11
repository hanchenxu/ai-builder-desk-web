import {
  ModalForm,
  ProFormDigit,
  ProFormList,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProFormTreeSelect,
} from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { message } from 'antd';
import type { FC } from 'react';
import {
  createTestCase,
  updateTestCase,
} from '@/services/ai-builder-desk-backend/testCase';
import { toTreeSelectData } from '../tree';

interface CaseFormProps {
  libraryId: number;
  tree: API.CaseDirectoryTreeItem[];
  trigger: React.ReactElement;
  values?: API.TestCaseItem;
  presetDirectoryId?: number;
  onOk?: () => void;
}

/** 新增/编辑用例：结构化步骤用 ProFormList 动态增删（后端限制 ≤30 步）。
 * 包络错误（40912 编号重复 / 40412 不存在 / 40310 无权限）由全局 errorHandler toast。
 */
const CaseForm: FC<CaseFormProps> = ({
  libraryId,
  tree,
  trigger,
  values,
  presetDirectoryId,
  onOk,
}) => {
  const [messageApi, contextHolder] = message.useMessage();
  const isEdit = Boolean(values);

  const { mutateAsync: run, isPending } = useMutation({
    mutationFn: async (body: API.TestCaseBody | API.TestCaseUpdateBody) => {
      if (values) {
        return updateTestCase(
          { case_id: values.id },
          body as API.TestCaseUpdateBody,
        );
      }
      return createTestCase(body as API.TestCaseBody);
    },
    onSuccess: () => {
      messageApi.success(isEdit ? '用例已更新' : '用例已创建');
      onOk?.();
    },
  });

  const initialValues = values
    ? {
        case_code: values.case_code,
        title: values.title,
        priority: values.priority,
        case_type: values.case_type,
        status: values.status,
        directory_id: values.directory_id,
        owner: values.owner,
        tags: values.tags,
        precondition: values.precondition,
        description: values.description,
        expected_result: values.expected_result,
        steps: values.steps,
      }
    : {
        priority: 'P2',
        case_type: '功能',
        status: '草稿',
        directory_id: presetDirectoryId ?? 0,
        tags: [],
        steps: [],
      };

  return (
    <>
      {contextHolder}
      <ModalForm
        title={isEdit ? '编辑用例' : '新增用例'}
        width="720px"
        trigger={trigger}
        modalProps={{
          okButtonProps: { loading: isPending },
          destroyOnClose: true,
        }}
        initialValues={initialValues}
        onFinish={async (value) => {
          try {
            if (values) {
              await run(value as API.TestCaseUpdateBody);
            } else {
              await run({
                ...value,
                library_id: libraryId,
              } as API.TestCaseBody);
            }
            return true;
          } catch {
            return false;
          }
        }}
      >
        <ProFormText
          name="case_code"
          label="用例编号"
          placeholder="留空自动生成 TC-0001"
        />
        <ProFormText
          name="title"
          label="用例标题"
          placeholder="如 用户使用正确密码登录成功"
          rules={[{ required: true, message: '用例标题为必填项' }]}
        />
        <ProFormSelect
          name="priority"
          label="优先级"
          valueEnum={{
            P0: { text: 'P0' },
            P1: { text: 'P1' },
            P2: { text: 'P2' },
            P3: { text: 'P3' },
          }}
        />
        <ProFormSelect
          name="case_type"
          label="用例类型"
          valueEnum={{
            功能: { text: '功能' },
            接口: { text: '接口' },
            性能: { text: '性能' },
            安全: { text: '安全' },
            兼容: { text: '兼容' },
            UI: { text: 'UI' },
            回归: { text: '回归' },
            其他: { text: '其他' },
          }}
        />
        <ProFormSelect
          name="status"
          label="状态"
          valueEnum={{
            草稿: { text: '草稿' },
            待评审: { text: '待评审' },
            已启用: { text: '已启用' },
            已废弃: { text: '已废弃' },
          }}
        />
        <ProFormTreeSelect
          name="directory_id"
          label="所属目录"
          placeholder="不选则挂在库根目录"
          allowClear
          fieldProps={{
            treeData: [
              { title: '库根目录', value: 0 },
              ...toTreeSelectData(tree),
            ],
          }}
        />
        <ProFormText name="owner" label="负责人" placeholder="用户名，可选" />
        <ProFormSelect
          name="tags"
          label="标签"
          mode="tags"
          placeholder="输入后回车添加"
        />
        <ProFormTextArea name="precondition" label="前置条件" rows={2} />
        <ProFormTextArea name="description" label="描述" rows={2} />
        <ProFormTextArea name="expected_result" label="整体预期结果" rows={2} />
        <ProFormList
          name="steps"
          label="测试步骤"
          creatorButtonProps={{ creatorButtonText: '添加步骤' }}
          min={0}
          max={30}
          alwaysShowItemLabel={false}
        >
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <ProFormDigit
              name="step_no"
              label="步骤号"
              min={1}
              max={30}
              width="xs"
              fieldProps={{ precision: 0 }}
            />
            <ProFormText
              name="action"
              label="操作"
              rules={[{ required: true }]}
            />
            <ProFormText
              name="expected"
              label="预期"
              rules={[{ required: true }]}
            />
          </div>
        </ProFormList>
      </ModalForm>
    </>
  );
};

export default CaseForm;
