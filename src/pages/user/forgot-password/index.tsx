import { LockOutlined, MailOutlined, UserOutlined } from '@ant-design/icons';
import { LoginForm, ProFormText } from '@ant-design/pro-components';
import { Helmet } from '@umijs/max';
import { Alert, App } from 'antd';
import { createStyles } from 'antd-style';
import React, { useState } from 'react';
import { Footer } from '@/components';
import { ErrorCode } from '@/requestErrorConfig';
import { resetPassword } from '@/services/ai-builder-desk-backend/user';
import { clearToken } from '@/token';
import Settings from '../../../../config/defaultSettings';

// 与登录页同款背景容器（卡片视觉来自 LoginForm 本体）
const useStyles = createStyles(() => {
  return {
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      overflow: 'auto',
      backgroundImage:
        "url('https://mdn.alipayobjects.com/yuyan_qk0oxh/afts/img/V-_oS6r-i7wAAAAAAAAAAAAAFl94AQBr')",
      backgroundSize: '100% 100%',
    },
  };
});

const ForgotPassword: React.FC = () => {
  // 用户名/邮箱不匹配等业务错误的内联提示（空串 = 不显示）
  const [errorText, setErrorText] = useState('');
  const { styles } = useStyles();
  const { message } = App.useApp();

  const handleSubmit = async (values: Record<string, any>) => {
    try {
      await resetPassword(
        {
          username: values.username,
          email: values.email,
          newPassword: values.newPassword,
        },
        { skipErrorHandler: true },
      );
      // 重置会吊销该用户全部会话：本地凭证立即作废，清掉再跳登录页，
      // 避免跳转后的任何请求吃 40100 被全局拦截器二次踢转
      clearToken();
      message.success('密码已重置，请使用新密码登录！');
      setTimeout(() => {
        window.location.href = '/user/login';
      }, 600);
    } catch (error) {
      const err = error as { info?: { code?: number } };
      if (err?.info?.code === ErrorCode.RESET_INFO_MISMATCH) {
        // 后端对「用户名不存在」与「邮箱不匹配」同码同文案（防枚举）
        setErrorText('用户名与邮箱不匹配');
        return;
      }
      message.error('重置失败，请重试！');
    }
  };

  return (
    <div className={styles.container}>
      <Helmet>
        <title>
          忘记密码
          {Settings.title && ` - ${Settings.title}`}
        </title>
      </Helmet>
      <div
        style={{
          flex: '1',
          padding: '32px 0',
        }}
      >
        <LoginForm
          contentStyle={{
            minWidth: 280,
            maxWidth: '75vw',
          }}
          logo={<img alt="logo" src="/logo.svg" />}
          title="AI Builder Desk"
          subTitle="通过用户名与注册邮箱重置密码"
          submitter={{ searchConfig: { submitText: '重置密码' } }}
          onFinish={async (values) => {
            await handleSubmit(values);
          }}
        >
          {errorText && (
            <Alert
              style={{ marginBottom: 24 }}
              title={errorText}
              type="error"
              showIcon
            />
          )}
          <ProFormText
            name="username"
            fieldProps={{
              size: 'large',
              prefix: <UserOutlined />,
            }}
            placeholder={'用户名'}
            rules={[
              {
                required: true,
                message: '用户名是必填项！',
              },
            ]}
          />
          <ProFormText
            name="email"
            fieldProps={{
              size: 'large',
              prefix: <MailOutlined />,
            }}
            placeholder={'注册时填写的邮箱'}
            rules={[
              {
                required: true,
                message: '邮箱是必填项！',
              },
              {
                pattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
                message: '不合法的邮箱地址！',
              },
            ]}
          />
          <ProFormText.Password
            name="newPassword"
            fieldProps={{
              size: 'large',
              prefix: <LockOutlined />,
            }}
            placeholder={'新密码：至少 6 位'}
            rules={[
              {
                required: true,
                message: '新密码是必填项！',
              },
              {
                min: 6,
                message: '新密码至少 6 位！',
              },
            ]}
          />
        </LoginForm>
      </div>
      <Footer />
    </div>
  );
};

export default ForgotPassword;
