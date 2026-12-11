/** 组织树的 react-query 缓存键（index 与 GroupForm 共用，写后失效刷新） */
export const GROUP_TREE_QUERY_KEY = ['group-tree'];

/** 深度优先平铺；顺序即展示序（后端已按 sort, id 排好） */
export function flattenTree(
  nodes: API.ConstantTreeItem[],
): API.ConstantTreeItem[] {
  return nodes.flatMap((n) => [n, ...flattenTree(n.children ?? [])]);
}

export interface TreeNode {
  value: number;
  title: string;
  children: TreeNode[];
}

/** 转 TreeSelect 数据；excludeId 非空时剔除该节点及其子树
 * （编辑改父时防选到自身子树，后端防环校验兜底） */
export function toTreeSelectData(
  nodes: API.ConstantTreeItem[],
  excludeId?: number,
): TreeNode[] {
  return nodes
    .filter((n) => n.id !== excludeId)
    .map((n) => ({
      value: n.id,
      title: n.data_value,
      children: toTreeSelectData(n.children ?? [], excludeId),
    }));
}
