import { Button, Flex } from 'antd';
import { EyeOutlined, PlusOutlined, EditOutlined } from '@ant-design/icons';
import { Routings } from '../../../shared/routing/routings'
import { useNavigate } from 'react-router';

import { GoodsTable } from '../../../components/GoodsTable.tsx';

export default () => {
  const navigate = useNavigate();

  return (
    <Flex vertical gap="middle" align="start">
      <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate(Routings.good.create.toNavigate())}>Create</Button>
      <GoodsTable />
    </Flex>
  );
};

