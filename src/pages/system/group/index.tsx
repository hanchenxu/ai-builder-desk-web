import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Popconfirm, Switch, Tooltip } from 'antd';
import type { Key } from 'react';
import React, { useEffect, useMemo, useState } from 'react';
import {
  deleteConstant,
  listConstantTree,
  updateConstant,
} from '@/services/ai-builder-desk-backend/constant';
import GroupForm from './components/GroupForm';
import { flattenTree, GROUP_TREE_QUERY_KEY } from './tree';

/** data 未就绪时的稳定空树。写 `data: tree = []` 的话，默认值每次渲染
 * 都是新数组 → useMemo(flat) 引用变 → useEffect setExpandedKeys →
 * 重渲染 → 再出新数组……React 报 Maximum update depth exceeded */
const EMPTY_TREE: API.ConstantTreeItem[] = [];

/**
 * 组织管理：复用常量接口的树形管理页（固定 business_code=GROUP、
 * business_source=0）。数据走 listConstantTree 整树（组织量级小，
 * 不分页不搜索），写操作经全局 errorHandler toast 业务错误。
 */
const GroupManager: React.FC = () => {
  const queryClient = useQueryClient();
  const { data: tree = EMPTY_TREE, isLoading } = useQuery({
    queryKey: GROUP_TREE_QUERY_KEY,
    queryFn: async () => {
      const res = await listConstantTree({
        business_code: 'GROUP',
        business_source: '0',
      });
      return res.data ?? [];
    },
  });

  const flat = useMemo(() => flattenTree(tree), [tree]);

  // 受控展开：defaultExpandAllRows 对异步数据无效，数据刷新后全展开
  const [expandedKeys, setExpandedKeys] = useState<readonly Key[]>([]);
  useEffect(() => {
    setExpandedKeys(flat.map((n) => n.id));
  }, [flat]);

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: GROUP_TREE_QUERY_KEY });

  const { mutateAsync: toggleActive } = useMutation({
    mutationFn: (record: API.ConstantTreeItem) =>
      updateConstant(
        { constant_id: record.id },
        { is_active: !record.is_active },
      ),
    onSuccess: invalidate,
  });

  const { mutate: removeRun } = useMutation({
    mutationFn: (id: number) => deleteConstant({ constant_id: id }),
    onSuccess: invalidate,
  });

  const { mutate: moveRun } = useMutation({
    mutationFn: (p: { id: number; sort: number }) =>
      updateConstant({ constant_id: p.id }, { sort: p.sort }),
    onSuccess: invalidate,
  });

  /** 同层上移/下移：sort 设为相邻节点 sort ∓ 1，严格小于/大于即换位
   * （后端按 sort, id 升序展示，sort 值无需紧凑，1 次请求搞定） */
  const onMove = (record: API.ConstantTreeItem, dir: -1 | 1) => {
    const siblings = flat.filter((n) => n.pid === record.pid);
    const idx = siblings.findIndex((n) => n.id === record.id);
    const target = siblings[idx + dir];
    if (!target) return;
    moveRun({ id: record.id, sort: target.sort + (dir === -1 ? -1 : 1) });
  };

  const columns: ProColumns<API.ConstantTreeItem>[] = [
    { title: '组织名称', dataIndex: 'data_value', ellipsis: true },
    { title: 'Key', dataIndex: 'data_key', width: 70 },
    {
      title: '启用',
      dataIndex: 'is_active',
      width: 70,
      render: (_, record) => (
        <Switch
          checked={record.is_active}
          size="small"
          onChange={() => toggleActive(record)}
        />
      ),
    },
    { title: '创建人', dataIndex: 'creator', width: 90 },
    { title: '更新人', dataIndex: 'modifier', width: 90 },
    {
      title: '操作',
      dataIndex: 'option',
      valueType: 'option',
      width: 250,
      render: (_, record) => {
        const siblings = flat.filter((n) => n.pid === record.pid);
        const idx = siblings.findIndex((n) => n.id === record.id);
        const isFirst = idx <= 0;
        const isLast = idx === siblings.length - 1 || idx < 0;
        const hasChildren = (record.children ?? []).length > 0;
        // 删除三重校验的前两道前端预判：须停用（后端 40904）+ 无子节点（40903）
        const deletable = !record.is_active && !hasChildren;
        return [
          <GroupForm
            key="create-child"
            trigger={
              <Button type="link" size="small">
                新增子组织
              </Button>
            }
            tree={tree}
            presetPid={record.id}
          />,
          <Tooltip key="up" title={isFirst ? '已是第一个' : ''}>
            <Button
              type="text"
              size="small"
              icon={<ArrowUpOutlined />}
              disabled={isFirst}
              onClick={() => onMove(record, -1)}
            />
          </Tooltip>,
          <Tooltip key="down" title={isLast ? '已是最后一个' : ''}>
            <Button
              type="text"
              size="small"
              icon={<ArrowDownOutlined />}
              disabled={isLast}
              onClick={() => onMove(record, 1)}
            />
          </Tooltip>,
          <GroupForm
            key="edit"
            trigger={
              <Button type="link" size="small">
                编辑
              </Button>
            }
            tree={tree}
            record={record}
          />,
          <Popconfirm
            key="delete"
            title={`删除「${record.data_value}」？`}
            disabled={!deletable}
            onConfirm={() => {
              removeRun(record.id);
            }}
          >
            {/* span 包一层让 disabled 按钮也能 hover 出禁用原因 */}
            <Tooltip
              title={
                record.is_active
                  ? '须先停用才能删除'
                  : hasChildren
                    ? '须先处理子组织'
                    : ''
              }
            >
              <span>
                <Button type="link" size="small" danger disabled={!deletable}>
                  删除
                </Button>
              </span>
            </Tooltip>
          </Popconfirm>,
        ];
      },
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<API.ConstantTreeItem>
        headerTitle={'组织架构'}
        rowKey="id"
        search={false}
        pagination={false}
        loading={isLoading}
        dataSource={tree}
        expandable={{
          expandedRowKeys: expandedKeys,
          onExpandedRowsChange: setExpandedKeys,
        }}
        toolBarRender={() => [
          <GroupForm
            key="create"
            trigger={
              <Button type="primary" icon={<PlusOutlined />}>
                新增组织
              </Button>
            }
            tree={tree}
          />,
        ]}
        columns={columns}
      />
    </PageContainer>
  );
};

export default GroupManager;
