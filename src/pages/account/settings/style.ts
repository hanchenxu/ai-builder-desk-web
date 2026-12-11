import { createStyles } from 'antd-style';

/**
 * 个人设置页布局：左侧竖向菜单 + 右侧内容（Pro 经典 settings 版式）。
 * 不用 ProCard（项目无该组件），flex 自实现。
 */
export const useStyles = createStyles(({ token }) => ({
  container: {
    display: 'flex',
    gap: token.marginLG,
    alignItems: 'flex-start',
  },
  menu: {
    width: 224,
    flexShrink: 0,
    background: 'transparent',
  },
  content: {
    flex: 1,
    minWidth: 0, // 防止内部表单撑破 flex 布局
  },
  // 基本设置：左侧头像列 + 右侧表单
  baseView: {
    display: 'flex',
    gap: token.marginXL,
    flexWrap: 'wrap',
  },
  avatarColumn: {
    width: 224,
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: token.marginSM,
    color: token.colorTextSecondary,
    fontSize: token.fontSizeSM,
  },
  baseForm: {
    flex: 1,
    minWidth: 280,
    maxWidth: 560,
  },
  // 安全设置内联错误提示（复刻登录页 LoginMessage 模式）
  securityAlert: {
    marginBottom: token.marginMD,
  },
}));
