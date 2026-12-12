import React from 'react';
import { Alert, Typography } from 'antd';
import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';

import {
  usePostApiClients,
  getGetApiClientsQueryKey,
} from '../../../api/generated/clients/clients';

import type { ClientUpsertDto } from '../../../api/model';
import { ClientForm } from '../../../components/ClientForm';
import { Routings } from '../../../shared/routing/routings';

const { Title } = Typography;

export default () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = usePostApiClients();

  const handleSubmit = async (values: ClientUpsertDto) => {
    try {
      const response = await mutation.mutateAsync({
        data: values,
      });

      await queryClient.invalidateQueries({
        queryKey: getGetApiClientsQueryKey(),
      });

      navigate(
        Routings.client.view.toNavigate(String(response.id)),
        { replace: true },
      );
    } catch {
      // Ошибка отображается через mutation.isError.
    }
  };

  return (
    <>
      <Title level={2}>Create client</Title>

      {mutation.isError && (
        <Alert
          type="error"
          message="Failed to create client"
          description={
            mutation.error instanceof Error
              ? mutation.error.message
              : 'An unexpected error occurred.'
          }
          style={{ marginBottom: 16 }}
        />
      )}

      <ClientForm
        submitText="Create"
        loading={mutation.isPending}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </>
  );
};
