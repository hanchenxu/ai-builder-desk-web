import {
  BellOutlined,
  LinkOutlined,
  LockOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Menu } from 'antd';
import React, { useState } from 'react';
import BaseView from './components/BaseView';
import BindingView from './components/BindingView';
import NotificationView from './components/NotificationView';
import SecurityView from './components/SecurityView';
import { useStyles } from './style';

/**
 * 个人设置页（Pro 经典 settings 版式）：左侧竖向菜单 + 右侧内容。
 * 注意：切换 Tab 即卸载面板组件，未保存的表单编辑会丢失（Pro 官方
 * 模板同此行为）。
 */
const AccountSettings: React.FC = () => {
  const { styles } = useStyles();
  const { initialState } = useModel('@@initialState');
  const [activeKey, setActiveKey] = useState('base');

  // 未登录兜底：正常进入本页必已登录（initialState 阻塞首屏）
  if (!initialState?.currentUser) {
    return null;
  }

  const items = [
    { key: 'base', icon: <UserOutlined />, label: '基本设置' },
    { key: 'security', icon: <LockOutlined />, label: '安全设置' },
    { key: 'binding', icon: <LinkOutlined />, label: '绑定账号' },
    { key: 'notification', icon: <BellOutlined />, label: '新消息通知' },
  ];

  return (
    <PageContainer title={false}>
      <div className={styles.container}>
        <Menu
          className={styles.menu}
          mode="inline"
          selectedKeys={[activeKey]}
          items={items}
          onClick={(e) => setActiveKey(e.key)}
        />
        <div className={styles.content}>
          {activeKey === 'base' && <BaseView />}
          {activeKey === 'security' && <SecurityView />}
          {activeKey === 'binding' && <BindingView />}
          {activeKey === 'notification' && <NotificationView />}
        </div>
      </div>
    </PageContainer>
  );
};

export default AccountSettings;
