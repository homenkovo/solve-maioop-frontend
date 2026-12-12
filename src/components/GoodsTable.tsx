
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
import type { GoodDto } from '../api/model';

import {
  useGetApiGoods,
  useDeleteApiGoodsId,
  getGetApiGoodsQueryKey,
} from '../api/generated/goods/goods';

import { Routings } from '../shared/routing/routings';

const { Title } = Typography;

export const GoodsTable: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: goods,
    isLoading,
    isError,
    error,
  } = useGetApiGoods();

  const deleteMutation = useDeleteApiGoodsId();

  const handleDelete = async (id: number) => {
    try {
      await deleteMutation.mutateAsync({ id });

      await queryClient.invalidateQueries({
        queryKey: getGetApiGoodsQueryKey(),
      });
    } catch {
      // Ошибка отображается через deleteMutation.isError.
    }
  };

  const columns: TableProps<GoodDto>['columns'] = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: 'Code',
      dataIndex: 'code',
      key: 'code',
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
                navigate(Routings.good.view.toNavigate(String(id)))
              }
            />

            <Button
              icon={<EditOutlined />}
              onClick={() =>
                navigate(Routings.good.edit.toNavigate(String(id)))
              }
            />

            <Popconfirm
              title="Delete good"
              description={`Are you sure you want to delete "${record.name}"?`}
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
        message="Cannot load data"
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
      <Title level={3}>Goods</Title>

      {deleteMutation.isError && (
        <Alert
          message="Cannot delete good"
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

      <Table<GoodDto>
        rowKey="id"
        columns={columns}
        dataSource={goods}
        loading={isLoading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};
