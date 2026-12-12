
import { Button, Flex } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router';

import { Routings } from '../../../shared/routing/routings';
import { ClientsTable } from '../../../components/ClientsTable';

export default () => {
  const navigate = useNavigate();

  return (
    <Flex vertical gap="middle" align="start">
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={() => navigate(Routings.client.create.toNavigate())}
      >
        Create
      </Button>

      <ClientsTable />
    </Flex>
  );
};
