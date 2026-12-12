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

import { useGetApiGoodsId } from '../../../api/generated/goods/goods';
import { Routings } from '../../../shared/routing/routings';

const { Title } = Typography;

export default () => {
  const { uid } = useParams();
  const navigate = useNavigate();

  const goodId = Number(uid);
  const validId = Number.isSafeInteger(goodId) && goodId > 0;

  const query = useGetApiGoodsId(goodId, {
    query: {
      enabled: validId,
    },
  });

  if (!validId) {
    return <Alert message="Invalid good ID" type="error" showIcon />;
  }

  if (query.isLoading) {
    return <Spin />;
  }

  if (query.isError) {
    return (
      <Alert
        message="Cannot load good"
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

  const good = query.data;

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Good details</Title>

      <Descriptions bordered column={1}>
        <Descriptions.Item label="ID">{good.id}</Descriptions.Item>
        <Descriptions.Item label="Name">{good.name}</Descriptions.Item>
        <Descriptions.Item label="Code">{good.code}</Descriptions.Item>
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
          onClick={() => navigate(Routings.good.edit.toNavigate(goodId))}
        >
          Edit
        </Button>
      </Space>
    </div>
  );
};

