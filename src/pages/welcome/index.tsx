import { PageContainer } from '@ant-design/pro-components';
import React from 'react';
import './index.css';

const Welcome: React.FC = () => {
  return (
    <PageContainer title={<>welcome</>}>
      <p>欢迎使用 AI Builder Desk</p>
    </PageContainer>
  );
};

export default Welcome;
