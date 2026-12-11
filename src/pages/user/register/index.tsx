import { LockOutlined, MailOutlined, UserOutlined } from '@ant-design/icons';
import { LoginForm, ProFormText } from '@ant-design/pro-components';
import { Helmet } from '@umijs/max';
import { Alert, App } from 'antd';
import { createStyles } from 'antd-style';
import React, { useState } from 'react';
import { Footer } from '@/components';
import { ErrorCode } from '@/requestErrorConfig';
import { register } from '@/services/ai-builder-desk-backend/user';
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

const Register: React.FC = () => {
  // 用户名已存在等业务错误的内联提示（空串 = 不显示）
  const [errorText, setErrorText] = useState('');
  const { styles } = useStyles();
  const { message } = App.useApp();

  const handleSubmit = async (values: Record<string, any>) => {
    try {
      // confirmPassword 纯前端一致性校验，不提交后端
      await register(
        {
          username: values.username,
          email: values.email,
          password: values.password,
        },
        { skipErrorHandler: true },
      );
      // 不自动登录：提示后整页跳登录页（重置运行时状态）
      message.success('注册成功，请登录！');
      setTimeout(() => {
        window.location.href = '/user/login';
      }, 600);
    } catch (error) {
      const err = error as { info?: { code?: number } };
      if (err?.info?.code === ErrorCode.USERNAME_EXISTS) {
        // 用户名冲突在表单上方内联提示，不弹全局 toast
        setErrorText('用户名已存在');
        return;
      }
      message.error('注册失败，请重试！');
    }
  };

  return (
    <div className={styles.container}>
      <Helmet>
        <title>
          注册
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
          subTitle="注册新账号"
          submitter={{ searchConfig: { submitText: '注 册' } }}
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
            placeholder={'用户名：3-32 位字母、数字、下划线或中划线'}
            rules={[
              {
                required: true,
                message: '用户名是必填项！',
              },
              {
                pattern: /^[A-Za-z0-9_-]{3,32}$/,
                message: '用户名须为 3-32 位字母、数字、下划线或中划线！',
              },
            ]}
          />
          <ProFormText
            name="email"
            fieldProps={{
              size: 'large',
              prefix: <MailOutlined />,
            }}
            placeholder={'邮箱'}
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
            name="password"
            fieldProps={{
              size: 'large',
              prefix: <LockOutlined />,
            }}
            placeholder={'密码：至少 6 位'}
            rules={[
              {
                required: true,
                message: '密码是必填项！',
              },
              {
                min: 6,
                message: '密码至少 6 位！',
              },
            ]}
          />
          <ProFormText.Password
            name="confirmPassword"
            fieldProps={{
              size: 'large',
              prefix: <LockOutlined />,
            }}
            placeholder={'确认密码'}
            rules={[
              {
                required: true,
                message: '确认密码是必填项！',
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致！'));
                },
              }),
            ]}
          />
        </LoginForm>
      </div>
      <Footer />
    </div>
  );
};

export default Register;
