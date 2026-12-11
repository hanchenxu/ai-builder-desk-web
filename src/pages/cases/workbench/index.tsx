import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  DeleteOutlined,
  EditOutlined,
  FolderAddOutlined,
  PlusOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from '@umijs/max';
import {
  Button,
  Descriptions,
  Drawer,
  Empty,
  Input,
  message,
  Popconfirm,
  Space,
  Spin,
  Tag,
  Tooltip,
  Tree,
} from 'antd';
import type { Key } from 'react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  deleteCaseDirectory,
  listCaseDirectories,
  updateCaseDirectory,
} from '@/services/ai-builder-desk-backend/caseDirectory';
import {
  deleteTestCase,
  listTestCases,
} from '@/services/ai-builder-desk-backend/testCase';
import CaseForm from './components/CaseForm';
import DirectoryForm from './components/DirectoryForm';
import { findNode, flattenTree, toAntdTreeData } from './tree';

const EMPTY_TREE: API.CaseDirectoryTreeItem[] = [];

/** 用例工作台：左侧目录树 + 右侧用例列表 + 详情抽屉。
 * library_id 从 URL query 带入（由用例库列表页跳转）。
 */
const CaseWorkbench: React.FC = () => {
  const [searchParams] = useSearchParams();
  const libraryId = Number(searchParams.get('library_id') ?? 0);
  const actionRef = useRef<ActionType | null>(null);
  const queryClient = useQueryClient();
  const [messageApi, contextHolder] = message.useMessage();

  const [selectedDir, setSelectedDir] = useState<number | null>(null);
  const [expandedKeys, setExpandedKeys] = useState<readonly Key[]>([]);
  const [keyword, setKeyword] = useState<string>('');
  const [detail, setDetail] = useState<API.TestCaseItem | null>(null);

  const treeKey = ['case-directory-tree', libraryId];
  const { data: tree = EMPTY_TREE, isLoading: treeLoading } = useQuery({
    queryKey: treeKey,
    queryFn: async () => {
      if (!libraryId) return [];
      const res = await listCaseDirectories({ library_id: libraryId });
      return res.data ?? [];
    },
    enabled: libraryId > 0,
  });

  const flat = useMemo(() => flattenTree(tree), [tree]);
  useEffect(() => {
    setExpandedKeys(['root', ...flat.map((n) => String(n.id))]);
  }, [flat]);

  const invalidateTree = () =>
    queryClient.invalidateQueries({ queryKey: treeKey });

  const { mutate: removeDir } = useMutation({
    mutationFn: (id: number) => deleteCaseDirectory({ directory_id: id }),
    onSuccess: invalidateTree,
  });

  const { mutate: moveDir } = useMutation({
    mutationFn: (p: { id: number; sort: number }) =>
      updateCaseDirectory({ directory_id: p.id }, { sort: p.sort }),
    onSuccess: invalidateTree,
  });

  const { mutate: removeCase } = useMutation({
    mutationFn: (id: number) => deleteTestCase({ case_id: id }),
    onSuccess: () => actionRef.current?.reload(),
  });

  const onMove = (record: API.CaseDirectoryItem, dir: -1 | 1) => {
    const siblings = flat.filter((n) => n.pid === record.pid);
    const idx = siblings.findIndex((n) => n.id === record.id);
    const target = siblings[idx + dir];
    if (!target) return;
    moveDir({ id: record.id, sort: target.sort + (dir === -1 ? -1 : 1) });
  };

  const filterDirId = selectedDir ?? undefined;
  const columns: ProColumns<API.TestCaseItem>[] = [
    { title: '编号', dataIndex: 'case_code', width: 100, search: false },
    { title: '标题', dataIndex: 'title', ellipsis: true, search: false },
    { title: '标题（模糊）', dataIndex: 'keyword', hideInTable: true },
    {
      title: '优先级',
      dataIndex: 'priority',
      width: 80,
      valueType: 'select',
      valueEnum: {
        P0: { text: 'P0' },
        P1: { text: 'P1' },
        P2: { text: 'P2' },
        P3: { text: 'P3' },
      },
    },
    {
      title: '类型',
      dataIndex: 'case_type',
      width: 80,
      valueType: 'select',
      valueEnum: {
        功能: { text: '功能' },
        接口: { text: '接口' },
        性能: { text: '性能' },
        安全: { text: '安全' },
        兼容: { text: '兼容' },
        UI: { text: 'UI' },
        回归: { text: '回归' },
        其他: { text: '其他' },
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 90,
      valueType: 'select',
      valueEnum: {
        草稿: { text: '草稿' },
        待评审: { text: '待评审' },
        已启用: { text: '已启用' },
        已废弃: { text: '已废弃' },
      },
    },
    { title: '负责人', dataIndex: 'owner', width: 90, search: false },
    {
      title: '标签',
      dataIndex: 'tags',
      width: 130,
      search: false,
      render: (_, record) => (
        <Space size={2} wrap>
          {(record.tags ?? []).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: '操作',
      dataIndex: 'option',
      valueType: 'option',
      width: 150,
      render: (_, record) => [
        <Button
          key="detail"
          type="link"
          size="small"
          onClick={() => setDetail(record)}
        >
          详情
        </Button>,
        <CaseForm
          key="edit"
          libraryId={libraryId}
          tree={tree}
          values={record}
          trigger={
            <Button type="link" size="small">
              编辑
            </Button>
          }
          onOk={() => actionRef.current?.reload()}
        />,
        <Popconfirm
          key="delete"
          title={`删除用例「${record.title}」？`}
          onConfirm={async () => removeCase(record.id)}
        >
          <Button type="link" size="small" danger>
            删除
          </Button>
        </Popconfirm>,
      ],
    },
  ];

  const treeData = useMemo(
    () => [
      {
        key: 'root',
        title: (
          <span onClick={() => setSelectedDir(null)}>根目录（全部用例）</span>
        ),
        children: toAntdTreeData(tree),
      },
    ],
    [tree],
  );

  return (
    <PageContainer title={false}>
      {contextHolder}
      {!libraryId ? (
        <Empty description="请从用例库列表进入工作台" />
      ) : (
        <div style={{ display: 'flex', gap: 16 }}>
          <div
            style={{
              width: 260,
              flexShrink: 0,
              background: '#fff',
              padding: 12,
              borderRadius: 8,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 8,
              }}
            >
              <span style={{ fontWeight: 600 }}>目录</span>
              <Tooltip title="刷新目录">
                <Button
                  type="text"
                  size="small"
                  icon={<ReloadOutlined />}
                  onClick={invalidateTree}
                />
              </Tooltip>
            </div>
            <Spin spinning={treeLoading}>
              <Tree
                treeData={treeData}
                expandedKeys={expandedKeys as any}
                onExpand={(keys) => setExpandedKeys(keys)}
                selectedKeys={
                  selectedDir === null ? ['root'] : [String(selectedDir)]
                }
                onSelect={(keys) => {
                  const key = String(keys[0] ?? '');
                  setSelectedDir(key === 'root' ? null : Number(key));
                  actionRef.current?.reload();
                }}
              />
            </Spin>
            <Space style={{ marginTop: 12 }} wrap>
              <DirectoryForm
                libraryId={libraryId}
                tree={tree}
                presetPid={selectedDir ?? 0}
                trigger={
                  <Button
                    type="dashed"
                    size="small"
                    icon={<FolderAddOutlined />}
                  >
                    新建目录
                  </Button>
                }
                onOk={invalidateTree}
              />
              <Input.Search
                size="small"
                placeholder="搜索目录"
                style={{ width: 110 }}
                onSearch={(v) => {
                  const hit = flat.find((n) => n.name.includes(v));
                  if (hit) {
                    setSelectedDir(hit.id);
                    actionRef.current?.reload();
                    messageApi.info(`已定位：${hit.name}`);
                  } else {
                    messageApi.warning('未找到匹配目录');
                  }
                }}
              />
            </Space>
            {selectedDir !== null && (
              <div
                style={{
                  marginTop: 12,
                  borderTop: '1px solid #f0f0f0',
                  paddingTop: 8,
                }}
              >
                <Space wrap>
                  <Tooltip title="上移">
                    <Button
                      type="text"
                      size="small"
                      icon={<ArrowUpOutlined />}
                      onClick={() => {
                        const node = findNode(tree, selectedDir);
                        if (node) onMove(node, -1);
                      }}
                    />
                  </Tooltip>
                  <Tooltip title="下移">
                    <Button
                      type="text"
                      size="small"
                      icon={<ArrowDownOutlined />}
                      onClick={() => {
                        const node = findNode(tree, selectedDir);
                        if (node) onMove(node, 1);
                      }}
                    />
                  </Tooltip>
                  <DirectoryForm
                    libraryId={libraryId}
                    tree={tree}
                    values={findNode(tree, selectedDir)}
                    trigger={
                      <Button type="text" size="small" icon={<EditOutlined />}>
                        编辑
                      </Button>
                    }
                    onOk={invalidateTree}
                  />
                  <Popconfirm
                    title="删除该目录？存在子目录或用例时将被拒绝。"
                    onConfirm={() => {
                      removeDir(selectedDir);
                      setSelectedDir(null);
                    }}
                  >
                    <Button
                      type="text"
                      size="small"
                      danger
                      icon={<DeleteOutlined />}
                    />
                  </Popconfirm>
                </Space>
              </div>
            )}
          </div>

          <div
            style={{
              flex: 1,
              minWidth: 0,
              background: '#fff',
              padding: 16,
              borderRadius: 8,
            }}
          >
            <ProTable<API.TestCaseItem, API.listTestCasesParams>
              headerTitle={
                selectedDir
                  ? `用例 · ${findNode(tree, selectedDir)?.name ?? ''}`
                  : '全部用例'
              }
              actionRef={actionRef}
              rowKey="id"
              search={{ labelWidth: 80 }}
              scroll={{ x: 1000 }}
              params={{
                library_id: libraryId,
                directory_id: filterDirId,
                keyword,
              }}
              toolBarRender={() => [
                <Input.Search
                  key="keyword"
                  allowClear
                  placeholder="搜索标题/编号"
                  style={{ width: 180 }}
                  onSearch={(v) => {
                    setKeyword(v);
                    actionRef.current?.reload();
                  }}
                />,
                <CaseForm
                  key="create"
                  libraryId={libraryId}
                  tree={tree}
                  presetDirectoryId={selectedDir ?? 0}
                  trigger={
                    <Button type="primary" icon={<PlusOutlined />}>
                      新增用例
                    </Button>
                  }
                  onOk={() => actionRef.current?.reload()}
                />,
              ]}
              request={async (params) => {
                const res = await listTestCases({
                  ...params,
                  library_id: libraryId,
                  directory_id: filterDirId,
                  keyword: keyword || undefined,
                });
                return (
                  res.data ?? {
                    data: [],
                    total: 0,
                    success: true,
                    pageSize: params.pageSize ?? 10,
                    current: params.current ?? 1,
                  }
                );
              }}
              columns={columns}
            />
          </div>
        </div>
      )}

      <Drawer
        title="用例详情"
        size={560}
        open={detail !== null}
        onClose={() => setDetail(null)}
      >
        {detail && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="编号">
              {detail.case_code}
            </Descriptions.Item>
            <Descriptions.Item label="标题">{detail.title}</Descriptions.Item>
            <Descriptions.Item label="优先级">
              {detail.priority}
            </Descriptions.Item>
            <Descriptions.Item label="类型">
              {detail.case_type}
            </Descriptions.Item>
            <Descriptions.Item label="状态">{detail.status}</Descriptions.Item>
            <Descriptions.Item label="负责人">
              {detail.owner ?? '-'}
            </Descriptions.Item>
            <Descriptions.Item label="标签">
              <Space size={2} wrap>
                {(detail.tags ?? []).map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </Space>
            </Descriptions.Item>
            <Descriptions.Item label="前置条件">
              {detail.precondition ?? '-'}
            </Descriptions.Item>
            <Descriptions.Item label="描述">
              {detail.description ?? '-'}
            </Descriptions.Item>
            <Descriptions.Item label="整体预期">
              {detail.expected_result ?? '-'}
            </Descriptions.Item>
            <Descriptions.Item label="测试步骤">
              {(detail.steps ?? []).length === 0 ? (
                '无'
              ) : (
                <div style={{ width: '100%' }}>
                  {detail.steps?.map((s) => (
                    <div
                      key={s.step_no}
                      style={{
                        borderBottom: '1px dashed #f0f0f0',
                        paddingBottom: 4,
                      }}
                    >
                      <b>步骤 {s.step_no}</b>：{s.action}
                      <br />
                      <span style={{ color: '#666' }}>预期：{s.expected}</span>
                    </div>
                  ))}
                </div>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="创建人">
              {detail.creator ?? '-'}
            </Descriptions.Item>
            <Descriptions.Item label="更新人">
              {detail.modifier ?? '-'}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Drawer>
    </PageContainer>
  );
};

export default CaseWorkbench;
