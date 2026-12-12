
import React, { useEffect } from 'react';
import { Button, Form, Input, Space } from 'antd';
import type { GoodUpsertDto } from '../api/model';

interface GoodFormProps {
  initialValues?: GoodUpsertDto;
  loading?: boolean;
  submitText: string;
  onSubmit: (values: GoodUpsertDto) => void;
  onCancel: () => void;
}

export const GoodForm: React.FC<GoodFormProps> = ({
  initialValues,
  loading = false,
  submitText,
  onSubmit,
  onCancel,
}) => {
  const [form] = Form.useForm<GoodUpsertDto>();

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    }
  }, [form, initialValues?.name, initialValues?.code]);

  const handleFinish = (values: GoodUpsertDto) => {
    onSubmit({
      name: values.name.trim(),
      code: values.code.trim(),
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
        label="Name"
        name="name"
        rules={[
          { required: true, message: 'Enter good name' },
          { whitespace: true, message: 'Name cannot be empty' },
        ]}
      >
        <Input maxLength={200} />
      </Form.Item>

      <Form.Item
        label="Code"
        name="code"
        rules={[
          { required: true, message: 'Enter good code' },
          { whitespace: true, message: 'Code cannot be empty' },
        ]}
      >
        <Input maxLength={100} />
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
