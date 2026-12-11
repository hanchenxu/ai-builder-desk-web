import { useModel } from '@umijs/max';
import { Avatar } from 'antd';
import React from 'react';
import { useStyles } from '../style';
import BaseForm from './BaseForm';

/** 基本设置：左侧头像展示（暂不支持上传）+ 右侧资料表单。 */
const BaseView: React.FC = () => {
  const { initialState } = useModel('@@initialState');
  const { styles } = useStyles();
  const currentUser = initialState?.currentUser;

  // 渲染门：umi initialState 插件阻塞首屏，正常不会走到；防御性兜底
  if (!currentUser) {
    return null;
  }

  return (
    <div className={styles.baseView}>
      <div className={styles.avatarColumn}>
        <Avatar size={104} src={currentUser.avatar} alt="用户头像" />
        <span>工号：{currentUser.userid}</span>
        <span>头像暂不支持修改</span>
      </div>
      <div className={styles.baseForm}>
        <BaseForm />
      </div>
    </div>
  );
};

export default BaseView;
