import { PlusOutlined } from '@ant-design/icons';
import {
  type ActionType,
  ModalForm,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { Button, message } from 'antd';
import type { FC } from 'react';
import {
  createCaseLibrary,
  updateCaseLibrary,
} from '@/services/ai-builder-desk-backend/caseLibrary';

interface LibraryFormProps {
  reload?: ActionType['reload'];
  trigger?: React.ReactElement;
  values?: API.CaseLibraryItem;
}

/** 新增/编辑用例库：编辑时带 values，用不同 mutation 分支处理。
 * 包络错误（40910 code 重复 / 40100 未登录）由全局 errorHandler toast。
 */
const LibraryForm: FC<LibraryFormProps> = ({ reload, trigger, values }) => {
  const [messageApi, contextHolder] = message.useMessage();
  const isEdit = Boolean(values);

  const { mutateAsync: run, isPending } = useMutation({
    mutationFn: async (
      body: API.CaseLibraryBody | API.CaseLibraryUpdateBody,
    ) => {
      if (values) {
        return updateCaseLibrary({ library_id: values.id }, body);
      }
      return createCaseLibrary(body as API.CaseLibraryBody);
    },
    onSuccess: () => {
      messageApi.success(isEdit ? '更新成功' : '新增成功');
      reload?.();
    },
  });

  return (
    <>
      {contextHolder}
      <ModalForm
        title={isEdit ? '编辑用例库' : '新增用例库'}
        width="480px"
        trigger={
          trigger ?? (
            <Button type="primary" icon={<PlusOutlined />}>
              新增用例库
            </Button>
          )
        }
        modalProps={{
          okButtonProps: { loading: isPending },
          destroyOnClose: true,
        }}
        initialValues={values}
        onFinish={async (value) => {
          try {
            await run(value as API.CaseLibraryBody);
            return true;
          } catch {
            return false;
          }
        }}
      >
        <ProFormText
          name="code"
          label="库编码"
          placeholder="如 QA-CORE，全局唯一，字母数字下划线中划线"
          rules={[
            { required: true, message: '库编码为必填项' },
            {
              pattern: /^[A-Za-z0-9_-]+$/,
              message: '仅允许字母、数字、下划线、中划线',
            },
          ]}
          disabled={isEdit}
        />
        <ProFormText
          name="name"
          label="库名称"
          placeholder="如 核心业务测试用例库"
          rules={[{ required: true, message: '库名称为必填项' }]}
        />
        <ProFormTextArea name="description" label="描述" rows={3} />
        <ProFormText name="owner" label="负责人" placeholder="用户名，可选" />
        <ProFormSwitch name="is_active" label="启用" initialValue={true} />
      </ModalForm>
    </>
  );
};

export default LibraryForm;
