import { Button } from "antd";
import { useNavigate } from "react-router";
import { Routings } from "../../../shared/routing/routings";

export default () => {
  const navigation = useNavigate();

  return (
    <>
      <h2>Create</h2>
      <footer>
        <Button onClick={() => navigation(Routings.client.list.toNavigate())}>Back</Button>
      </footer>
    </>
  );
};

