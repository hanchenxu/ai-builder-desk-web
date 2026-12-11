/**
 * @name 代理的配置
 * @see 在生产环境 代理是无法生效的，所以这里没有生产环境的配置
 * -------------------------------
 * The agent cannot take effect in the production environment
 * so there is no configuration of the production environment
 * For details, please see
 * https://pro.ant.design/docs/deploy
 *
 * @doc https://umijs.org/docs/guides/proxy
 */
export default {
  // 代理到自研 FastAPI 后端（ai-builder-desk-backend，端口 8002）。
  // 注意不能用 8001：dev server 跑在 8000 时，utoopack 会占用 8001 作内部端口。
  dev: {
    // localhost:8000/api/** -> http://localhost:8002/api/**
    '/api/': {
      // 要代理的地址
      target: 'http://localhost:8002',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
    },
  },
  /**
   * @name 详细的代理配置
   * @doc https://github.com/chimurai/http-proxy-middleware
   */
};
