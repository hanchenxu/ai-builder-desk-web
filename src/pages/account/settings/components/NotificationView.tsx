import { List, Switch } from 'antd';
import React, { useState } from 'react';

type NotifyItem = {
  key: string;
  title: string;
  description: string;
};

const ITEMS: NotifyItem[] = [
  {
    key: 'system',
    title: '系统消息',
    description: '系统公告、升级维护通知等',
  },
  {
    key: 'todo',
    title: '待办任务',
    description: '分配给我的任务提醒',
  },
  {
    key: 'approval',
    title: '审批提醒',
    description: '与我相关的审批流转提醒',
  },
];

// localStorage 持久化键（纯前端演示，无后端支撑）
const STORAGE_KEY = 'account-notifications';

/** 读取持久化的开关状态；缺省全开。 */
function loadState(): Record<string, boolean> {
  const defaults = Object.fromEntries(ITEMS.map((i) => [i.key, true]));
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

/** 新消息通知：纯前端演示（localStorage 持久化）。 */
const NotificationView: React.FC = () => {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(loadState);

  const toggle = (key: string, checked: boolean) => {
    setEnabled((prev) => {
      const next = { ...prev, [key]: checked };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // localStorage 不可用（隐私模式等）时退化为会话内状态
      }
      return next;
    });
  };

  return (
    <List
      dataSource={ITEMS}
      renderItem={(item) => (
        <List.Item
          actions={[
            <Switch
              key="switch"
              checked={enabled[item.key] ?? false}
              checkedChildren="开"
              unCheckedChildren="关"
              onChange={(checked) => toggle(item.key, checked)}
            />,
          ]}
        >
          <List.Item.Meta title={item.title} description={item.description} />
        </List.Item>
      )}
    />
  );
};

export default NotificationView;
