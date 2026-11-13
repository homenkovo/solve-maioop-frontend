import { Button } from "antd";
import { useNavigate, useParams } from "react-router";
import { Routings } from "../../../shared/routing/routings";

export default () => {
  const navigation = useNavigate();
  const { uid } = useParams();

  return (
    <>
      <h2>Edit {uid}</h2>
      <footer>
        <Button onClick={() => navigation(Routings.client.list.toNavigate())}>Back</Button>
      </footer>
    </>
  );
};

