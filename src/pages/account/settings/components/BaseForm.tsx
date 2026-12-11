import {
  ProForm,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { useModel } from '@umijs/max';
import { message } from 'antd';
import React, { startTransition } from 'react';
import { updateAccountProfile } from '@/services/ai-builder-desk-backend/user';

/**
 * 基本设置表单：提交 PUT /api/account/profile（部分更新语义，后端
 * merge 保留 geographic/tags 等未编辑字段）。保存成功后用响应直接
 * 回填全局 currentUser（镜像登录页的 setInitialState 先例）。
 */
const BaseForm: React.FC = () => {
  const { initialState, setInitialState } = useModel('@@initialState');
  const [messageApi, contextHolder] = message.useMessage();
  const currentUser = initialState?.currentUser;

  const { mutateAsync: save, isPending } = useMutation({
    mutationFn: (values: API.AccountProfileBody) =>
      updateAccountProfile(values),
    onSuccess: (res) => {
      messageApi.success('更新基本信息成功');
      startTransition(() => {
        setInitialState((s) => ({ ...s, currentUser: res.data ?? undefined }));
      });
    },
    // 错误不在这里 toast：未 skip 全局 errorHandler，40100 会自动清凭证跳
    // 登录页，其余码全局已弹具体 message；这里再弹会双提示
  });

  if (!currentUser) {
    return null;
  }

  const onFinish = async (values: API.AccountProfileBody) => {
    try {
      await save(values);
    } catch {
      // 全局 errorHandler 已统一提示，吞掉避免 unhandled rejection
    }
  };

  return (
    <>
      {contextHolder}
      <ProForm
        initialValues={{
          name: currentUser.name,
          email: currentUser.email,
          phone: currentUser.phone,
          signature: currentUser.signature,
          title: currentUser.title,
          address: currentUser.address,
          country: currentUser.country,
        }}
        onFinish={onFinish}
        loading={isPending}
        submitter={{
          searchConfig: { submitText: '更新基本信息' },
          resetButtonProps: { style: { display: 'none' } },
        }}
      >
        <ProFormText
          name="name"
          width="md"
          label="昵称"
          rules={[{ required: true, message: '请输入昵称！' }]}
        />
        <ProFormText
          name="email"
          width="md"
          label="邮箱"
          rules={[
            { required: true, message: '请输入邮箱！' },
            { type: 'email', message: '邮箱格式不正确！' },
          ]}
        />
        <ProFormText name="phone" width="md" label="联系电话" />
        <ProFormText name="title" width="md" label="职位" />
        <ProFormText name="country" width="md" label="国家/地区" />
        <ProFormText name="address" width="md" label="具体地址" />
        <ProFormTextArea
          name="signature"
          width="md"
          label="个人签名"
          placeholder="介绍一下自己吧"
        />
      </ProForm>
    </>
  );
};

export default BaseForm;
