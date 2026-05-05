import { useParams, Link } from "react-router-dom";
import users from "../data";

function UserDetail() {
  const { id } = useParams();

  const user = users.find((u) => u.id === Number(id));

  return (
    <div className="page">
      <h1>User Detail</h1>

      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Age: {user.age}</p>

      <Link to="/users">Go Back</Link>
    </div>
  );
}

export default UserDetail;