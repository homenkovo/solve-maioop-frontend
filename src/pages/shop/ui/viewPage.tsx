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

import { useGetApiShopsId } from '../../../api/generated/shops/shops';
import { Routings } from '../../../shared/routing/routings';

const { Title } = Typography;

export default () => {
  const { uid } = useParams();
  const navigate = useNavigate();

  const shopId = Number(uid);
  const validId = Number.isSafeInteger(shopId) && shopId > 0;

  const query = useGetApiShopsId(shopId, {
    query: {
      enabled: validId,
    },
  });

  if (!validId) {
    return <Alert message="Invalid shop ID" type="error" showIcon />;
  }

  if (query.isLoading) {
    return <Spin />;
  }

  if (query.isError) {
    return (
      <Alert
        message="Cannot load shop"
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

  const shop = query.data;

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Shop details</Title>

      <Descriptions bordered column={1}>
        <Descriptions.Item label="ID">{shop.id}</Descriptions.Item>
        <Descriptions.Item label="Name">{shop.name}</Descriptions.Item>
        <Descriptions.Item label="Code">{shop.code}</Descriptions.Item>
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
          onClick={() => navigate(Routings.shop.edit.toNavigate(shopId))}
        >
          Edit
        </Button>
      </Space>
    </div>
  );
};

