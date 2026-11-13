import { Button } from 'antd';
import { EyeOutlined, PlusOutlined, EditOutlined } from '@ant-design/icons';
import { Routings } from '../../../shared/routing/routings'
import { useNavigate } from 'react-router';

export default () => {
  const navigate = useNavigate();

  return (
    <>
      <Button icon={<PlusOutlined />} onClick={() => navigate(Routings.client.create.toNavigate())}>Create</Button>
      <ol>
        <li value="1">
          <Button icon={<EyeOutlined />} onClick={() => navigate(Routings.client.view.toNavigate(1))}>View</Button>
          <Button icon={<EditOutlined />} onClick={() => navigate(Routings.client.edit.toNavigate(1))}>Edit</Button>
        </li>
      </ol>
    </>
  );
};

