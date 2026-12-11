import { message as staticMessage } from 'antd';
import type { MessageInstance } from 'antd/es/message/interface';

// antd 静态 message.xxx() 不经过 ConfigProvider/App 上下文（控制台会警告
// “Static function can not consume context”），可消费 context 的实例只能
// 在组件里用 App.useApp() 拿——非组件代码（requestErrorConfig 的全局
// errorHandler）通过本模块桥接：根容器挂载时绑定，之后都走绑定实例。
let messageApi: MessageInstance | null = null;

/** 根容器（src/app.tsx 的 MessageBinder）挂载时调用 */
export function bindMessage(api: MessageInstance): void {
  messageApi = api;
}

/** 非组件环境取 message；未绑定（应用极早期的请求失败、测试环境）兜底静态方法 */
export function getMessage(): MessageInstance {
  return messageApi ?? staticMessage;
}
