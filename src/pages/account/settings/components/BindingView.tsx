import { useModel } from '@umijs/max';
import { Button, List, message } from 'antd';
import React from 'react';

type BindingItem = {
  title: string;
  description: string;
  bound: boolean;
};

/**
 * 绑定账号：纯前端演示列表（无后端支撑）。邮箱/手机展示当前用户的
 * 真实资料值，其余为演示条目。
 */
const BindingView: React.FC = () => {
  const { initialState } = useModel('@@initialState');
  const [messageApi, contextHolder] = message.useMessage();
  const currentUser = initialState?.currentUser;

  if (!currentUser) {
    return null;
  }

  const items: BindingItem[] = [
    {
      title: '邮箱',
      description: `已绑定邮箱：${currentUser.email}`,
      bound: true,
    },
    {
      title: '手机',
      description: currentUser.phone
        ? `已绑定手机：${currentUser.phone}`
        : '未绑定手机',
      bound: Boolean(currentUser.phone),
    },
    { title: '密保问题', description: '未设置密保问题', bound: false },
    { title: '实名认证', description: '未进行实名认证', bound: false },
  ];

  return (
    <>
      {contextHolder}
      <List
        dataSource={items}
        renderItem={(item) => (
          <List.Item
            actions={[
              <Button
                key="action"
                type="link"
                onClick={() =>
                  messageApi.info(
                    item.bound
                      ? '演示页面：修改功能未接入后端'
                      : '演示页面：绑定功能未接入后端',
                  )
                }
              >
                {item.bound ? '修改' : '绑定'}
              </Button>,
            ]}
          >
            <List.Item.Meta title={item.title} description={item.description} />
          </List.Item>
        )}
      />
    </>
  );
};

export default BindingView;
