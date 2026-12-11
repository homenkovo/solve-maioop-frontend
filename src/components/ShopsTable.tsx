import React from 'react';
import { Table, Tag, Alert, Button, Typography, Space } from 'antd';
import { useNavigate } from 'react-router';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import { useGetApiShops } from '../api/generated/shops/shops';
import { Routings } from '../shared/routing/routings';

import { ShopDto } from '../api/model';

const { Title } = Typography;

export const ShopsTable: React.FC = () => {
  const navigate = useNavigate();
  const { data: shops, isLoading, isError, error } = useGetApiShops();

  const columns: TableProps<ShopDto>['columns'] = [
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
      render: (_, record) => (
        <Space>
          <Button icon={<EyeOutlined />} onClick={() => navigate(Routings.shop.view.toNavigate(record.id!))}/>
          <Button icon={<EditOutlined />} onClick={() => navigate(Routings.shop.edit.toNavigate(record.id!))}/>
        </Space>
      ),
    },
  ];

  if (isError) {
    return (
      <Alert
        message="Cannot load data"
        description={error?.message || 'Unknown'}
        type="error"
        showIcon
      />
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Shops</Title>
      <Table<ShopDto>
        rowKey="id"
        columns={columns}
        dataSource={shops}
        loading={isLoading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};

