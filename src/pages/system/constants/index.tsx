import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Popconfirm, Switch } from 'antd';
import React, { useRef } from 'react';
import {
  deleteConstant,
  listConstants,
  updateConstant,
} from '@/services/ai-builder-desk-backend/constant';
import CreateForm from './components/CreateForm';
import UpdateForm from './components/UpdateForm';

/**
 * 常量/枚举数据管理（constants 表）。
 * 写操作的包络错误（40902/40903/40904/40300/40100）统一交给全局
 * errorHandler toast，页面不重复提示。
 */
const ConstantManager: React.FC = () => {
  const actionRef = useRef<ActionType | null>(null);
  const queryClient = useQueryClient();

  const { mutateAsync: toggleActive } = useMutation({
    mutationFn: (record: API.ConstantItem) =>
      updateConstant(
        { constant_id: record.id },
        { is_active: !record.is_active },
      ),
    onSuccess: () => {
      actionRef.current?.reload();
    },
  });

  const { mutateAsync: removeRun } = useMutation({
    mutationFn: (id: number) => deleteConstant({ constant_id: id }),
    onSuccess: () => {
      actionRef.current?.reload();
      queryClient.invalidateQueries({ queryKey: ['constants'] });
    },
  });

  const columns: ProColumns<API.ConstantItem>[] = [
    { title: 'ID', dataIndex: 'id', width: 64, search: false },
    { title: '业务模块', dataIndex: 'business_code', width: 110 },
    { title: '业务来源', dataIndex: 'business_source', width: 100 },
    { title: 'Key', dataIndex: 'data_key', width: 80, search: false },
    {
      title: 'Value',
      dataIndex: 'data_value',
      ellipsis: true,
      search: false,
    },
    // keyword 与后端查询参数对齐（data_value 模糊匹配），只在搜索区出现
    { title: '值（模糊）', dataIndex: 'keyword', hideInTable: true },
    { title: '父ID', dataIndex: 'pid', width: 72, valueType: 'digit' },
    { title: '排序', dataIndex: 'sort', width: 70, search: false },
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
    { title: '创建人', dataIndex: 'creator', width: 90, search: false },
    { title: '更新人', dataIndex: 'modifier', width: 90, search: false },
    {
      title: '创建时间',
      dataIndex: 'gmt_create',
      valueType: 'dateTime',
      width: 150,
      search: false,
    },
    {
      title: '更新时间',
      dataIndex: 'gmt_modified',
      valueType: 'dateTime',
      width: 150,
      search: false,
    },
    {
      title: '操作',
      dataIndex: 'option',
      valueType: 'option',
      width: 110,
      render: (_, record) => [
        <UpdateForm
          key="edit"
          trigger={
            <Button type="link" size="small">
              编辑
            </Button>
          }
          onOk={actionRef.current?.reload}
          values={record}
        />,
        <Popconfirm
          key="delete"
          title={`删除「${record.data_value}」？`}
          disabled={record.is_active}
          onConfirm={async () => {
            await removeRun(record.id);
          }}
        >
          {/* 只有停用的才能删：未停用时按钮置灰（后端也有 40904 兜底） */}
          <Button type="link" size="small" danger disabled={record.is_active}>
            删除
          </Button>
        </Popconfirm>,
      ],
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<API.ConstantItem, API.listConstantsParams>
        headerTitle={'常量数据管理'}
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 90 }}
        scroll={{ x: 1200 }}
        toolBarRender={() => [
          <CreateForm key="create" reload={actionRef.current?.reload} />,
        ]}
        request={async (params) => {
          const res = await listConstants(params);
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

export default ConstantManager;
