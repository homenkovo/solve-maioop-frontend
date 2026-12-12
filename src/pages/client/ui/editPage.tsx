
import React from 'react';
import { Alert, Spin, Typography } from 'antd';
import { useNavigate, useParams } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';

import {
  useGetApiClientsId,
  usePutApiClientsId,
  getGetApiClientsQueryKey,
  getGetApiClientsIdQueryKey,
} from '../../../api/generated/clients/clients';

import type { ClientUpsertDto } from '../../../api/model';
import { ClientForm } from '../../../components/ClientForm';
import { Routings } from '../../../shared/routing/routings';

const { Title } = Typography;

export default () => {
  const { uid } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const clientId = Number(uid);
  const validId = Number.isSafeInteger(clientId) && clientId > 0;

  const query = useGetApiClientsId(clientId, {
    query: {
      enabled: validId,
    },
  });

  const mutation = usePutApiClientsId();

  const handleSubmit = async (values: ClientUpsertDto) => {
    try {
      await mutation.mutateAsync({
        id: clientId,
        data: values,
      });

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: getGetApiClientsQueryKey(),
        }),
        queryClient.invalidateQueries({
          queryKey: getGetApiClientsIdQueryKey(clientId),
        }),
      ]);

      navigate(
        Routings.client.view.toNavigate(String(clientId)),
        { replace: true },
      );
    } catch {
      // Ошибка отображается через mutation.isError.
    }
  };

  if (!validId) {
    return <Alert type="error" message="Invalid client ID" />;
  }

  if (query.isLoading) {
    return <Spin />;
  }

  if (query.isError) {
    return (
      <Alert
        type="error"
        message="Failed to load client"
        description={
          query.error instanceof Error
            ? query.error.message
            : 'An unexpected error occurred.'
        }
      />
    );
  }

  // customInstance возвращает непосредственно payload.
  const client = query.data;

  if (!client) {
    return <Alert type="warning" message="Client not found" />;
  }

  return (
    <>
      <Title level={2}>Edit client</Title>

      {mutation.isError && (
        <Alert
          type="error"
          message="Failed to update client"
          description={
            mutation.error instanceof Error
              ? mutation.error.message
              : 'An unexpected error occurred.'
          }
          style={{ marginBottom: 16 }}
        />
      )}

      <ClientForm
        initialValues={{
          firstName: client.firstName,
          lastName: client.lastName,
          patronymic: client.patronymic,
          birthday: client.birthday,
        }}
        submitText="Save"
        loading={mutation.isPending}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </>
  );
};
