
import React from 'react';
import { Alert, Typography } from 'antd';
import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';

import {
  usePostApiGoods,
  getGetApiGoodsQueryKey,
} from '../../../api/generated/goods/goods';

import type { GoodUpsertDto } from '../../../api/model';
import { GoodForm } from '../../../components/GoodForm';
import { Routings } from '../../../shared/routing/routings';

const { Title } = Typography;

export default () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = usePostApiGoods();

  const handleSubmit = async (values: GoodUpsertDto) => {
    try {
      const response = await mutation.mutateAsync({
        data: values,
      });

      await queryClient.invalidateQueries({
        queryKey: getGetApiGoodsQueryKey(),
      });

      navigate(
        Routings.good.view.toNavigate(String(response.id)),
        { replace: true },
      );
    } catch {
      // Ошибка отображается через mutation.isError.
    }
  };

  return (
    <>
      <Title level={2}>Create good</Title>

      {mutation.isError && (
        <Alert
          type="error"
          message="Failed to create good"
          description={
            mutation.error instanceof Error
              ? mutation.error.message
              : 'An unexpected error occurred.'
          }
          style={{ marginBottom: 16 }}
        />
      )}

      <GoodForm
        submitText="Create"
        loading={mutation.isPending}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </>
  );
};
