export default [
  {
    path: '/user',
    layout: false,
    routes: [
      {
        name: '登录',
        path: '/user/login',
        component: './user/login',
      },
      {
        name: '注册',
        path: '/user/register',
        component: './user/register',
      },
      {
        name: '忘记密码',
        path: '/user/forgot-password',
        component: './user/forgot-password',
      },
    ],
  },
  {
    path: '/welcome',
    name: '欢迎',
    icon: 'smile',
    component: './welcome',
  },
  {
    path: '/cases',
    name: '测试用例',
    icon: 'experiment',
    routes: [
      {
        path: '/cases',
        redirect: '/cases/library',
      },
      {
        path: '/cases/library',
        name: '用例库管理',
        component: './cases/library',
      },
      {
        path: '/cases/workbench',
        name: '用例工作台',
        component: './cases/workbench',
      },
    ],
  },
  {
    path: '/system',
    name: '系统管理',
    icon: 'crown',
    access: 'canAdmin',
    routes: [
      {
        path: '/system',
        redirect: '/system/group',
      },
      {
        path: '/system/group',
        name: '组织管理',
        component: './system/group',
      },
      {
        path: '/system/constants',
        name: '常量管理',
        component: './system/constants',
      },
    ],
  },
  {
    // 头像下拉「个人设置」入口的目标页；hideInMenu：不进侧边菜单（mix+splitMenus
    // 布局下隐藏路由左侧 sider 为空属固有表现）
    path: '/account/settings',
    name: '个人设置',
    hideInMenu: true,
    component: './account/settings',
  },
  {
    path: '/',
    redirect: '/welcome',
  },
  {
    component: './exception/404',
    layout: false,
    path: './*',
  },
];
