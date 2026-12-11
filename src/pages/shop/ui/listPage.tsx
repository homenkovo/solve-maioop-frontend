import { Button, Flex } from 'antd';
import { EyeOutlined, PlusOutlined, EditOutlined } from '@ant-design/icons';
import { Routings } from '../../../shared/routing/routings'
import { useNavigate } from 'react-router';

import { ShopsTable } from '../../../components/ShopsTable.tsx';

export default () => {
  const navigate = useNavigate();

  return (
    <Flex vertical gap="middle" align="start">
      <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate(Routings.shop.create.toNavigate())}>Create</Button>
      <ShopsTable />
    </Flex>
  );
};

