import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useMutation } from '@tanstack/react-query';
import { history } from '@umijs/max';
import { Button, Popconfirm, Switch } from 'antd';
import React, { useRef } from 'react';
import {
  deleteCaseLibrary,
  listCaseLibraries,
  updateCaseLibrary,
} from '@/services/ai-builder-desk-backend/caseLibrary';
import LibraryForm from './components/LibraryForm';
import MembersModal from './components/MembersModal';

/** 用例库管理：库的增删改查 + 启停 + 成员配置 + 进入工作台。
 * 写操作的包络错误（40910/40914/40310/40100）由全局 errorHandler toast。
 * 系统 admin 看全部库，普通用户仅看自己为成员的库（后端过滤）。
 */
const CaseLibraryManager: React.FC = () => {
  const actionRef = useRef<ActionType | null>(null);

  const { mutateAsync: toggleActive } = useMutation({
    mutationFn: (record: API.CaseLibraryItem) =>
      updateCaseLibrary(
        { library_id: record.id },
        { is_active: !record.is_active },
      ),
    onSuccess: () => actionRef.current?.reload(),
  });

  const { mutateAsync: removeRun } = useMutation({
    mutationFn: (id: number) => deleteCaseLibrary({ library_id: id }),
    onSuccess: () => actionRef.current?.reload(),
  });

  const openWorkbench = (library: API.CaseLibraryItem) =>
    history.push(`/cases/workbench?library_id=${library.id}`);

  const columns: ProColumns<API.CaseLibraryItem>[] = [
    { title: 'ID', dataIndex: 'id', width: 64, search: false },
    { title: '编码', dataIndex: 'code', width: 120 },
    { title: '名称', dataIndex: 'name', ellipsis: true, search: false },
    { title: '名称（模糊）', dataIndex: 'keyword', hideInTable: true },
    {
      title: '启用',
      dataIndex: 'active',
      width: 70,
      valueType: 'select',
      valueEnum: {
        true: { text: '启用' },
        false: { text: '停用' },
      },
      render: (_, record) => (
        <Switch
          checked={record.is_active}
          size="small"
          onChange={() => toggleActive(record)}
        />
      ),
    },
    { title: '负责人', dataIndex: 'owner', width: 100, search: false },
    { title: '创建人', dataIndex: 'creator', width: 90, search: false },
    {
      title: '创建时间',
      dataIndex: 'gmt_create',
      valueType: 'dateTime',
      width: 150,
      search: false,
    },
    {
      title: '操作',
      dataIndex: 'option',
      valueType: 'option',
      width: 280,
      render: (_, record) => [
        <Button
          key="workbench"
          type="link"
          size="small"
          onClick={() => openWorkbench(record)}
        >
          进入工作台
        </Button>,
        <MembersModal
          key="members"
          libraryId={record.id}
          libraryName={record.name}
          trigger={
            <Button type="link" size="small">
              成员
            </Button>
          }
        />,
        <LibraryForm
          key="edit"
          values={record}
          trigger={
            <Button type="link" size="small">
              编辑
            </Button>
          }
        />,
        <Popconfirm
          key="delete"
          title={`删除用例库「${record.name}」？库内有目录或用例时将被拒绝。`}
          onConfirm={async () => {
            await removeRun(record.id);
          }}
        >
          <Button type="link" size="small" danger>
            删除
          </Button>
        </Popconfirm>,
      ],
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<API.CaseLibraryItem, API.listCaseLibrariesParams>
        headerTitle="用例库管理"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 90 }}
        scroll={{ x: 1100 }}
        toolBarRender={() => [
          <LibraryForm key="create" reload={actionRef.current?.reload} />,
        ]}
        request={async (params) => {
          const res = await listCaseLibraries(params);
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
    </PageContainer>
  );
};

export default CaseLibraryManager;
