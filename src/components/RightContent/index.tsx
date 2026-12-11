import { BookOutlined } from '@ant-design/icons';
import { Button, Tooltip } from 'antd';
import React from 'react';
import useHeaderActionStyles from './style';

export const DocLink: React.FC = () => {
  const { styles } = useHeaderActionStyles();
  return (
    <Tooltip title="使用文档">
      <Button
        type="text"
        className={styles.action}
        icon={<BookOutlined />}
        aria-label="使用文档"
        onClick={() => {
          // 外部链接用 window.open；umi 路由只处理站内路径
          window.open(
            'https://github.com/ant-design/ant-design-pro',
            '_blank',
            'noopener,noreferrer',
          );
        }}
      />
    </Tooltip>
  );
};
