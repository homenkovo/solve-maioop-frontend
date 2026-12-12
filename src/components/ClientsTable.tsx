
import React from 'react';
import {
  Table,
  Alert,
  Button,
  Typography,
  Space,
  Popconfirm,
} from 'antd';

import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';

import {
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
} from '@ant-design/icons';

import type { TableProps } from 'antd';
import type { ClientResponseDto } from '../api/model';

import {
  useGetApiClients,
  useDeleteApiClientsId,
  getGetApiClientsQueryKey,
} from '../api/generated/clients/clients';

import { Routings } from '../shared/routing/routings';

const { Title } = Typography;

export const ClientsTable: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: clients,
    isLoading,
    isError,
    error,
  } = useGetApiClients();

  const deleteMutation = useDeleteApiClientsId();

  const handleDelete = async (id: number) => {
    try {
      await deleteMutation.mutateAsync({ id });

      await queryClient.invalidateQueries({
        queryKey: getGetApiClientsQueryKey(),
      });
    } catch {
      // Ошибка отображается через deleteMutation.isError.
    }
  };

  const columns: TableProps<ClientResponseDto>['columns'] = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'First name',
      dataIndex: 'firstName',
      key: 'firstName',
    },
    {
      title: 'Last name',
      dataIndex: 'lastName',
      key: 'lastName',
    },
    {
      title: 'Patronymic',
      dataIndex: 'patronymic',
      key: 'patronymic',
      render: (value: string | null) => value || '—',
    },
    {
      title: 'Birthday',
      dataIndex: 'birthday',
      key: 'birthday',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => {
        const id = Number(record.id);

        return (
          <Space>
            <Button
              icon={<EyeOutlined />}
              onClick={() =>
                navigate(Routings.client.view.toNavigate(String(id)))
              }
            />

            <Button
              icon={<EditOutlined />}
              onClick={() =>
                navigate(Routings.client.edit.toNavigate(String(id)))
              }
            />

            <Popconfirm
              title="Delete client"
              description={`Are you sure you want to delete "${record.firstName} ${record.lastName}"?`}
              okText="Delete"
              cancelText="Cancel"
              okButtonProps={{
                danger: true,
                loading:
                  deleteMutation.isPending &&
                  deleteMutation.variables?.id === id,
              }}
              onConfirm={() => handleDelete(id)}
            >
              <Button
                danger
                icon={<DeleteOutlined />}
              />
            </Popconfirm>
          </Space>
        );
      },
    },
  ];

  if (isError) {
    return (
      <Alert
        message="Cannot load clients"
        description={
          error instanceof Error ? error.message : 'Unknown error'
        }
        type="error"
        showIcon
      />
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Clients</Title>

      {deleteMutation.isError && (
        <Alert
          message="Cannot delete client"
          description={
            deleteMutation.error instanceof Error
              ? deleteMutation.error.message
              : 'Unknown error'
          }
          type="error"
          showIcon
          closable
          style={{ marginBottom: 16 }}
        />
      )}

      <Table<ClientResponseDto>
        rowKey="id"
        columns={columns}
        dataSource={clients}
        loading={isLoading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};
