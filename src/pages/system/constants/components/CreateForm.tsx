import { PlusOutlined } from '@ant-design/icons';
import {
  type ActionType,
  ModalForm,
  ProFormDigit,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { Button, message } from 'antd';
import type { FC } from 'react';
import { createConstant } from '@/services/ai-builder-desk-backend/constant';

interface CreateFormProps {
  reload?: ActionType['reload'];
}

const CreateForm: FC<CreateFormProps> = (props) => {
  const { reload } = props;

  const [messageApi, contextHolder] = message.useMessage();

  // 包络错误（40902 同父 key 重复 / 40100 未登录等）由全局 errorHandler
  // toast，这里只在成功时提示
  const { mutateAsync: run, isPending: loading } = useMutation({
    mutationFn: createConstant,
    onSuccess: () => {
      messageApi.success('新增成功');
      reload?.();
    },
  });

  return (
    <>
      {contextHolder}
      <ModalForm
        title={'新增常量'}
        width="420px"
        trigger={
          <Button type="primary" icon={<PlusOutlined />}>
            新增
          </Button>
        }
        modalProps={{ okButtonProps: { loading } }}
        onFinish={async (value) => {
          try {
            await run(value as API.ConstantBody);
            return true;
          } catch {
            return false;
          }
        }}
      >
        <ProFormText
          name="business_code"
          label="业务模块"
          placeholder="如 ENV_INFO / CASE_LIB"
          rules={[{ required: true, message: '业务模块为必填项' }]}
        />
        <ProFormText
          name="data_key"
          label="Key"
          placeholder="不填则自动编号（同父下最大 +1）"
        />
        <ProFormText
          name="data_value"
          label="Value"
          placeholder="展示值，如 中国区"
          rules={[{ required: true, message: 'Value 为必填项' }]}
        />
        <ProFormText
          name="business_source"
          label="业务来源"
          placeholder="无细分场景保持 0"
          initialValue="0"
        />
        <ProFormDigit
          name="pid"
          label="父节点 ID"
          placeholder="顶级填 0"
          initialValue={0}
          min={0}
          fieldProps={{ precision: 0 }}
        />
        <ProFormDigit
          name="sort"
          label="排序"
          initialValue={0}
          fieldProps={{ precision: 0 }}
        />
        <ProFormSwitch name="is_active" label="启用" initialValue={true} />
      </ModalForm>
    </>
  );
};

export default CreateForm;
