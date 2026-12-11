import { describe, expect, it } from 'vitest';
import { toAntdTreeData } from './tree';

const dir = (
  id: number,
  name: string,
  children: API.CaseDirectoryTreeItem[] = [],
): API.CaseDirectoryTreeItem => ({
  id,
  library_id: 14,
  pid: 0,
  name,
  sort: 0,
  gmt_create: '2026-12-11T00:00:00.000000',
  gmt_modified: '2026-12-11T00:00:00.000000',
  children,
});

describe('toAntdTreeData（后端树 → antd Tree）', () => {
  it('把 id/name 映射为 key/title，并递归子节点', () => {
    const nodes = [dir(16, '一级目录1', [dir(17, '二级目录')])];

    expect(toAntdTreeData(nodes)).toEqual([
      {
        key: '16',
        title: '一级目录1',
        children: [{ key: '17', title: '二级目录', children: [] }],
      },
    ]);
  });

  it('children 缺失时按空数组处理', () => {
    const nodes = [
      {
        ...dir(3, '无子节点'),
        children: undefined,
      },
    ] as API.CaseDirectoryTreeItem[];

    expect(toAntdTreeData(nodes)).toEqual([
      { key: '3', title: '无子节点', children: [] },
    ]);
  });
});
