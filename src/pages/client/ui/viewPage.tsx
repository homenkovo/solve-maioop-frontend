
import React from 'react';
import {
  Alert,
  Button,
  Descriptions,
  Spin,
  Typography,
  Space,
} from 'antd';

import { useNavigate, useParams } from 'react-router';

import {
  EditOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons';

import { useGetApiClientsId } from '../../../api/generated/clients/clients';
import { Routings } from '../../../shared/routing/routings';

const { Title } = Typography;

export default () => {
  const { uid } = useParams();
  const navigate = useNavigate();

  const clientId = Number(uid);
  const validId = Number.isSafeInteger(clientId) && clientId > 0;

  const query = useGetApiClientsId(clientId, {
    query: {
      enabled: validId,
    },
  });

  if (!validId) {
    return <Alert message="Invalid client ID" type="error" showIcon />;
  }

  if (query.isLoading) {
    return <Spin />;
  }

  if (query.isError) {
    return (
      <Alert
        message="Cannot load client"
        description={
          query.error instanceof Error
            ? query.error.message
            : 'Unknown error'
        }
        type="error"
        showIcon
      />
    );
  }

  // customInstance возвращает непосредственно payload.
  const client = query.data;

  if (!client) {
    return (
      <Alert
        message="Client not found"
        type="warning"
        showIcon
      />
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Client details</Title>

      <Descriptions bordered column={1}>
        <Descriptions.Item label="ID">
          {client.id}
        </Descriptions.Item>

        <Descriptions.Item label="First name">
          {client.firstName}
        </Descriptions.Item>

        <Descriptions.Item label="Last name">
          {client.lastName}
        </Descriptions.Item>

        <Descriptions.Item label="Patronymic">
          {client.patronymic || '—'}
        </Descriptions.Item>

        <Descriptions.Item label="Birthday">
          {client.birthday}
        </Descriptions.Item>
      </Descriptions>

      <Space style={{ marginTop: 16 }}>
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
        >
          Back
        </Button>

        <Button
          type="primary"
          icon={<EditOutlined />}
          onClick={() =>
            navigate(Routings.client.edit.toNavigate(String(client.id)))
          }
        >
          Edit
        </Button>
      </Space>
    </div>
  );
};
