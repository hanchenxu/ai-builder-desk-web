import { ProForm, ProFormText } from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { useModel } from '@umijs/max';
import { Alert, message } from 'antd';
import React, { startTransition, useState } from 'react';
import { updateAccountPassword } from '@/services/ai-builder-desk-backend/user';
import { clearToken } from '@/token';
import { useStyles } from '../style';

/**
 * 安全设置：修改密码。skip 全局错误处理——旧密码错误（40001）在表单上方
 * 内联展示（复刻登录页 40101 的模式），其余错误自行分派。
 *
 * 成功后端会吊销该用户全部会话：toast 提示 → 清全局 currentUser →
 * 延迟 600ms 整页跳登录页（让 toast 可见；期间不可再发任何请求，
 * token 已失效，发了必吃 40100 形成双重跳转）。
 */
const SecurityView: React.FC = () => {
  const { setInitialState } = useModel('@@initialState');
  const { styles } = useStyles();
  const [messageApi, contextHolder] = message.useMessage();
  const [oldPasswordError, setOldPasswordError] = useState(false);

  const { mutateAsync: save, isPending } = useMutation({
    mutationFn: (body: API.AccountPasswordBody) =>
      updateAccountPassword(body, { skipErrorHandler: true }),
  });

  const onFinish = async (values: {
    oldPassword: string;
    newPassword: string;
  }) => {
    setOldPasswordError(false);
    try {
      await save(values);
    } catch (error) {
      const err = error as { info?: { code?: number; message?: string } };
      if (err?.info?.code === 40001) {
        // 旧密码错误：表单上方内联提示，不全局 toast
        setOldPasswordError(true);
        return;
      }
      if (err?.info?.code === 40100) {
        // 会话已失效（如另一处改过密码）：复刻全局 40100 处理
        clearToken();
        window.location.href = '/user/login';
        return;
      }
      messageApi.error(err?.info?.message || '修改失败，请重试');
      return;
    }

    // 成功：会话已被后端吊销，走「提示 → 清状态 → 延迟整页跳转」
    messageApi.success('密码修改成功，请重新登录');
    startTransition(() => {
      setInitialState((s) => ({ ...s, currentUser: undefined }));
    });
    setTimeout(() => {
      clearToken();
      window.location.href = '/user/login';
    }, 600);
  };

  return (
    <>
      {contextHolder}
      {oldPasswordError && (
        <Alert
          className={styles.securityAlert}
          type="error"
          showIcon
          title="旧密码错误，请重新输入"
          closable={{ onClose: () => setOldPasswordError(false) }}
        />
      )}
      <ProForm
        onFinish={onFinish}
        loading={isPending}
        submitter={{
          searchConfig: { submitText: '更新密码' },
          resetButtonProps: { style: { display: 'none' } },
        }}
      >
        <ProFormText.Password
          name="oldPassword"
          width="md"
          label="旧密码"
          placeholder="请输入旧密码"
          rules={[{ required: true, message: '请输入旧密码！' }]}
        />
        <ProFormText.Password
          name="newPassword"
          width="md"
          label="新密码"
          placeholder="请输入新密码（至少 6 位）"
          rules={[
            { required: true, message: '请输入新密码！' },
            { min: 6, message: '新密码至少 6 位！' },
          ]}
        />
        <ProFormText.Password
          name="confirmPassword"
          width="md"
          label="确认新密码"
          placeholder="请再次输入新密码"
          rules={[
            { required: true, message: '请再次输入新密码！' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('newPassword') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('两次输入的新密码不一致！'));
              },
            }),
          ]}
        />
      </ProForm>
    </>
  );
};

export default SecurityView;
