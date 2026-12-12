
import React from 'react';
import { Alert, Typography } from 'antd';
import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';

import {
  usePostApiShops,
  getGetApiShopsQueryKey,
} from '../../../api/generated/shops/shops';

import type { ShopUpsertDto } from '../../../api/model';
import { ShopForm } from '../../../components/ShopForm';
import { Routings } from '../../../shared/routing/routings';

const { Title } = Typography;

export default () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = usePostApiShops();

  const handleSubmit = async (values: ShopUpsertDto) => {
    try {
      const response = await mutation.mutateAsync({
        data: values,
      });

      await queryClient.invalidateQueries({
        queryKey: getGetApiShopsQueryKey(),
      });

      navigate(
        Routings.shop.view.toNavigate(String(response.id)),
        { replace: true },
      );
    } catch {
      // Ошибка отображается через mutation.isError.
    }
  };

  return (
    <>
      <Title level={2}>Create shop</Title>

      {mutation.isError && (
        <Alert
          type="error"
          message="Failed to create shop"
          description={
            mutation.error instanceof Error
              ? mutation.error.message
              : 'An unexpected error occurred.'
          }
          style={{ marginBottom: 16 }}
        />
      )}

      <ShopForm
        submitText="Create"
        loading={mutation.isPending}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </>
  );
};
