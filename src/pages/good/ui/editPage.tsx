
import React from 'react';
import { Alert, Spin, Typography } from 'antd';
import { useNavigate, useParams } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';

import {
  useGetApiGoodsId,
  usePutApiGoodsId,
  getGetApiGoodsQueryKey,
  getGetApiGoodsIdQueryKey,
} from '../../../api/generated/goods/goods';

import type { GoodUpsertDto } from '../../../api/model';
import { GoodForm } from '../../../components/GoodForm';
import { Routings } from '../../../shared/routing/routings';

const { Title } = Typography;

export default () => {
  const { uid } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const goodId = Number(uid);
  const validId = Number.isSafeInteger(goodId) && goodId > 0;

  const query = useGetApiGoodsId(goodId, {
    query: {
      enabled: validId,
    },
  });

  const mutation = usePutApiGoodsId();

  const handleSubmit = async (values: GoodUpsertDto) => {
    try {
      await mutation.mutateAsync({
        id: goodId,
        data: values,
      });

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: getGetApiGoodsQueryKey(),
        }),
        queryClient.invalidateQueries({
          queryKey: getGetApiGoodsIdQueryKey(goodId),
        }),
      ]);

      navigate(
        Routings.good.view.toNavigate(String(goodId)),
        { replace: true },
      );
    } catch {
      // Ошибка отображается ниже через mutation.isError.
    }
  };

  if (!validId) {
    return <Alert type="error" message="Invalid good ID" />;
  }

  if (query.isLoading) {
    return <Spin />;
  }

  if (query.isError) {
    return (
      <Alert
        type="error"
        message="Failed to load good"
        description={
          query.error instanceof Error
            ? query.error.message
            : 'An unexpected error occurred.'
        }
      />
    );
  }

  // customInstance возвращает непосредственно payload, а не response.data.
  const good = query.data;

  if (!good) {
    return <Alert type="warning" message="Good not found" />;
  }

  return (
    <>
      <Title level={2}>Edit good</Title>

      {mutation.isError && (
        <Alert
          type="error"
          message="Failed to update good"
          description={
            mutation.error instanceof Error
              ? mutation.error.message
              : 'An unexpected error occurred.'
          }
          style={{ marginBottom: 16 }}
        />
      )}

      <GoodForm
        initialValues={{
          name: good.name,
          code: good.code,
        }}
        submitText="Save"
        loading={mutation.isPending}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </>
  );
};
