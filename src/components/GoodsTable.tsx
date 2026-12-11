import React from 'react';
import { Table, Tag, Alert, Button, Typography, Space } from 'antd';
import { useNavigate } from 'react-router';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import { GoodDto } from '../api/model';
import { useGetApiGoods } from '../api/generated/goods/goods';
import { Routings } from '../shared/routing/routings'; 

const { Title } = Typography;

export const GoodsTable: React.FC = () => {
  const navigate = useNavigate();
  const { data: goods, isLoading, isError, error } = useGetApiGoods();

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
      render: (_, record) => (
        <Space>
          <Button icon={<EyeOutlined />} onClick={() => navigate(Routings.good.view.toNavigate(record.id!))}/>
          <Button icon={<EditOutlined />} onClick={() => navigate(Routings.good.edit.toNavigate(record.id!))}/>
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
      <Title level={3}>Goods</Title>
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

