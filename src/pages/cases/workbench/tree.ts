/** 用例目录树工具：与 system/group/tree.ts 同构，针对 CaseDirectoryTreeItem。 */

/** 深度优先平铺；顺序即展示序（后端已按 sort, id 排好） */
export function flattenTree(
  nodes: API.CaseDirectoryTreeItem[],
): API.CaseDirectoryTreeItem[] {
  return nodes.flatMap((n) => [n, ...flattenTree(n.children ?? [])]);
}

export interface TreeNode {
  value: number;
  title: string;
  children: TreeNode[];
}

/** antd Tree 节点（key/title）；后端返回的是 id/name，不能直接传给 Tree。 */
export interface AntdTreeNode {
  key: string;
  title: string;
  children: AntdTreeNode[];
}

/** 转 antd Tree 数据：id→key（字符串，与 selectedKeys 一致），name→title */
export function toAntdTreeData(
  nodes: API.CaseDirectoryTreeItem[],
): AntdTreeNode[] {
  return nodes.map((n) => ({
    key: String(n.id),
    title: n.name,
    children: toAntdTreeData(n.children ?? []),
  }));
}

/** 转 TreeSelect 数据；excludeId 非空时剔除该节点及其子树（编辑改父时防选自身子树） */
export function toTreeSelectData(
  nodes: API.CaseDirectoryTreeItem[],
  excludeId?: number,
): TreeNode[] {
  return nodes
    .filter((n) => n.id !== excludeId)
    .map((n) => ({
      value: n.id,
      title: n.name,
      children: toTreeSelectData(n.children ?? [], excludeId),
    }));
}

/** 从树中按 id 找节点 */
export function findNode(
  nodes: API.CaseDirectoryTreeItem[],
  id: number,
): API.CaseDirectoryTreeItem | undefined {
  for (const n of nodes) {
    if (n.id === id) return n;
    const found = findNode(n.children ?? [], id);
    if (found) return found;
  }
  return undefined;
}
