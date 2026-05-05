import users from "../data";
import { Link } from "react-router-dom";

function Users() {
  return (
    <div className="page">
      <h1>Users List</h1>

      {users.map((user) => (
        <div key={user.id} className="card">
          <h3>{user.name}</h3>
          <p>{user.email}</p>

          <Link to={`/users/${user.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default Users;