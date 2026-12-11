import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { ModalForm } from '@ant-design/pro-components';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Alert, Button, Input, message, Select, Space, Table } from 'antd';
import type { FC } from 'react';
import { useState } from 'react';
import {
  listCaseLibraryMembers,
  replaceCaseLibraryMembers,
} from '@/services/ai-builder-desk-backend/caseLibrary';

interface MembersModalProps {
  libraryId: number;
  libraryName: string;
  trigger: React.ReactElement;
}

interface MemberRow {
  username: string;
  role: 'admin' | 'viewer';
}

/** 成员配置弹窗：先拉取当前成员，表格内增删行，提交时全量覆盖。
 * 后端校验用户名存在（42200）与至少一名 admin（40915），由全局 errorHandler toast。
 */
const MembersModal: FC<MembersModalProps> = ({
  libraryId,
  libraryName,
  trigger,
}) => {
  const [messageApi, contextHolder] = message.useMessage();
  const [rows, setRows] = useState<MemberRow[]>([]);
  const queryClient = useQueryClient();
  const queryKey = ['case-library-members', libraryId];

  useQuery({
    queryKey,
    queryFn: async () => {
      const res = await listCaseLibraryMembers({ library_id: libraryId });
      setRows(
        (res.data ?? []).map((m) => ({
          username: m.username,
          role: m.role as 'admin' | 'viewer',
        })),
      );
      return res.data ?? [];
    },
  });

  const { mutateAsync: run, isPending } = useMutation({
    mutationFn: (members: MemberRow[]) =>
      replaceCaseLibraryMembers({ library_id: libraryId }, { members }),
    onSuccess: () => {
      messageApi.success('成员配置已保存');
      queryClient.invalidateQueries({ queryKey });
    },
  });

  const updateRow = (index: number, patch: Partial<MemberRow>) =>
    setRows((prev) =>
      prev.map((r, i) => (i === index ? { ...r, ...patch } : r)),
    );

  return (
    <>
      {contextHolder}
      <ModalForm
        title={`成员配置 · ${libraryName}`}
        width="620px"
        trigger={trigger}
        modalProps={{
          okButtonProps: { loading: isPending },
          destroyOnClose: true,
        }}
        onFinish={async () => {
          try {
            await run(rows);
            return true;
          } catch {
            return false;
          }
        }}
      >
        <Alert
          type="info"
          showIcon
          title="admin 可管理库/目录/用例与成员；viewer 只读。至少保留一名 admin。"
          style={{ marginBottom: 12 }}
        />
        <Table<MemberRow>
          rowKey="username"
          size="small"
          pagination={false}
          dataSource={rows}
          columns={[
            {
              title: '用户名',
              dataIndex: 'username',
              render: (v: string, _r, index) => (
                <Input
                  size="small"
                  value={v}
                  placeholder="已注册的用户名"
                  onChange={(e) =>
                    updateRow(index, { username: e.target.value })
                  }
                />
              ),
            },
            {
              title: '角色',
              dataIndex: 'role',
              width: 140,
              render: (v: 'admin' | 'viewer', _r, index) => (
                <Select
                  size="small"
                  value={v}
                  style={{ width: '100%' }}
                  options={[
                    { value: 'admin', label: '管理员' },
                    { value: 'viewer', label: '查看者' },
                  ]}
                  onChange={(value) => updateRow(index, { role: value })}
                />
              ),
            },
            {
              title: '操作',
              width: 56,
              render: (_v, _r, index) => (
                <Button
                  type="text"
                  danger
                  size="small"
                  icon={<DeleteOutlined />}
                  onClick={() =>
                    setRows((prev) => prev.filter((_, i) => i !== index))
                  }
                />
              ),
            },
          ]}
        />
        <Space style={{ marginTop: 12 }}>
          <Button
            type="dashed"
            icon={<PlusOutlined />}
            onClick={() =>
              setRows((prev) => [...prev, { username: '', role: 'viewer' }])
            }
          >
            添加成员
          </Button>
        </Space>
      </ModalForm>
    </>
  );
};

export default MembersModal;
