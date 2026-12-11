import React from 'react';
import { Table, Tag, Alert, Button, Typography, Space } from 'antd';
import { useNavigate } from 'react-router';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import { ClientDto } from '../api/model';
import { useGetApiClients } from '../api/generated/clients/clients';
import { Routings } from '../shared/routing/routings';

const { Title } = Typography;

export const ClientsTable: React.FC = () => {
  const navigate = useNavigate();

  const { data: clients, isLoading, isError, error } = useGetApiClients();

  const columns: TableProps<ClientDto>['columns'] = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'First Name',
      dataIndex: 'firstName',
      key: 'firstName',
    },
    {
      title: 'Last Name',
      dataIndex: 'lastName',
      key: 'lastName',
    },
    {
      title: 'Patronymic',
      dataIndex: 'patronymic',
      key: 'patronymic',
    },
    {
      title: 'Birthday',
      dataIndex: 'birthday',
      key: 'birthday',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button icon={<EyeOutlined />} onClick={() => navigate(Routings.client.view.toNavigate(record.id!))}/>
          <Button icon={<EditOutlined />} onClick={() => navigate(Routings.client.edit.toNavigate(record.id!))}/>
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
      <Title level={3}>Clients</Title>
      <Table<ClientDto>
        rowKey="id"
        columns={columns}
        dataSource={clients}
        loading={isLoading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};

