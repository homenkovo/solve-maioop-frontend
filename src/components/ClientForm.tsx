
import React, { useEffect } from 'react';
import { Button, Form, Input, Space } from 'antd';
import type { ClientUpsertDto } from '../api/model';

interface ClientFormProps {
  initialValues?: ClientUpsertDto;
  loading?: boolean;
  submitText: string;
  onSubmit: (values: ClientUpsertDto) => void;
  onCancel: () => void;
}

export const ClientForm: React.FC<ClientFormProps> = ({
  initialValues,
  loading = false,
  submitText,
  onSubmit,
  onCancel,
}) => {
  const [form] = Form.useForm<ClientUpsertDto>();

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    }
  }, [
    form,
    initialValues?.firstName,
    initialValues?.lastName,
    initialValues?.patronymic,
    initialValues?.birthday,
  ]);

  const handleFinish = (values: ClientUpsertDto) => {
    onSubmit({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      patronymic: values.patronymic?.trim() || null,
      birthday: values.birthday,
    });
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleFinish}
      disabled={loading}
      style={{ maxWidth: 500 }}
    >
      <Form.Item
        label="First name"
        name="firstName"
        rules={[
          { required: true, message: 'Enter first name' },
          { whitespace: true, message: 'First name cannot be empty' },
        ]}
      >
        <Input maxLength={200} />
      </Form.Item>

      <Form.Item
        label="Last name"
        name="lastName"
        rules={[
          { required: true, message: 'Enter last name' },
          { whitespace: true, message: 'Last name cannot be empty' },
        ]}
      >
        <Input maxLength={200} />
      </Form.Item>

      <Form.Item
        label="Patronymic"
        name="patronymic"
      >
        <Input maxLength={200} />
      </Form.Item>

      <Form.Item
        label="Birthday"
        name="birthday"
        rules={[
          { required: true, message: 'Select birthday' },
        ]}
      >
        <Input type="date" />
      </Form.Item>

      <Space>
        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
        >
          {submitText}
        </Button>

        <Button
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
      </Space>
    </Form>
  );
};
