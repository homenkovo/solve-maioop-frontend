
import React from 'react';
import { Alert, Spin, Typography } from 'antd';
import { useNavigate, useParams } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';

import {
  useGetApiShopsId,
  usePutApiShopsId,
  getGetApiShopsQueryKey,
  getGetApiShopsIdQueryKey,
} from '../../../api/generated/shops/shops';

import type { ShopUpsertDto } from '../../../api/model';
import { ShopForm } from '../../../components/ShopForm';
import { Routings } from '../../../shared/routing/routings';

const { Title } = Typography;

export default () => {
  const { uid } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const shopId = Number(uid);
  const validId = Number.isSafeInteger(shopId) && shopId > 0;

  const query = useGetApiShopsId(shopId, {
    query: {
      enabled: validId,
    },
  });

  const mutation = usePutApiShopsId();

  const handleSubmit = async (values: ShopUpsertDto) => {
    try {
      await mutation.mutateAsync({
        id: shopId,
        data: values,
      });

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: getGetApiShopsQueryKey(),
        }),
        queryClient.invalidateQueries({
          queryKey: getGetApiShopsIdQueryKey(shopId),
        }),
      ]);

      navigate(
        Routings.shop.view.toNavigate(String(shopId)),
        { replace: true },
      );
    } catch {
      // Ошибка отображается ниже через mutation.isError.
    }
  };

  if (!validId) {
    return <Alert type="error" message="Invalid shop ID" />;
  }

  if (query.isLoading) {
    return <Spin />;
  }

  if (query.isError) {
    return (
      <Alert
        type="error"
        message="Failed to load shop"
        description={
          query.error instanceof Error
            ? query.error.message
            : 'An unexpected error occurred.'
        }
      />
    );
  }

  // customInstance возвращает непосредственно payload, а не response.data.
  const shop = query.data;

  if (!shop) {
    return <Alert type="warning" message="Shop not found" />;
  }

  return (
    <>
      <Title level={2}>Edit shop</Title>

      {mutation.isError && (
        <Alert
          type="error"
          message="Failed to update shop"
          description={
            mutation.error instanceof Error
              ? mutation.error.message
              : 'An unexpected error occurred.'
          }
          style={{ marginBottom: 16 }}
        />
      )}

      <ShopForm
        initialValues={{
          name: shop.name,
          code: shop.code,
        }}
        submitText="Save"
        loading={mutation.isPending}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </>
  );
};
