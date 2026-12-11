import type { ActionType } from '@ant-design/pro-components';
import {
  ModalForm,
  ProFormDigit,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { message } from 'antd';
import type { FC, ReactElement } from 'react';
import { updateConstant } from '@/services/ai-builder-desk-backend/constant';

interface UpdateFormProps {
  trigger: ReactElement;
  onOk?: ActionType['reload'];
  values: API.ConstantItem;
}

/** 编辑常量：仅可改 data_key/data_value/pid/sort/is_active（与后端
 * ConstantUpdateBody 对齐；business_code/business_source 建后不可改）。 */
const UpdateForm: FC<UpdateFormProps> = (props) => {
  const { trigger, onOk, values } = props;

  const [messageApi, contextHolder] = message.useMessage();

  const { mutateAsync: run, isPending: loading } = useMutation({
    mutationFn: (body: API.ConstantUpdateBody) =>
      updateConstant({ constant_id: values.id }, body),
    onSuccess: () => {
      messageApi.success('保存成功');
      onOk?.();
    },
  });

  return (
    <>
      {contextHolder}
      <ModalForm<API.ConstantUpdateBody>
        title={`编辑：${values.data_value}（${values.business_code} / key=${values.data_key}）`}
        width="420px"
        trigger={trigger}
        modalProps={{ okButtonProps: { loading } }}
        initialValues={{
          data_key: values.data_key,
          data_value: values.data_value,
          pid: values.pid,
          sort: values.sort,
          is_active: values.is_active,
        }}
        onFinish={async (value) => {
          try {
            await run(value);
            return true;
          } catch {
            return false;
          }
        }}
      >
        <ProFormText
          name="data_key"
          label="Key"
          rules={[{ required: true, message: 'Key 为必填项' }]}
        />
        <ProFormText
          name="data_value"
          label="Value"
          rules={[{ required: true, message: 'Value 为必填项' }]}
        />
        <ProFormDigit
          name="pid"
          label="父节点 ID"
          min={0}
          fieldProps={{ precision: 0 }}
          extra="修改父节点时后端会校验存在性并防环"
        />
        <ProFormDigit name="sort" label="排序" fieldProps={{ precision: 0 }} />
        <ProFormSwitch name="is_active" label="启用" />
      </ModalForm>
    </>
  );
};

export default UpdateForm;
