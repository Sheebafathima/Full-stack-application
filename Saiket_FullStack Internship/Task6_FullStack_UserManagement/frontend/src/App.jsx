import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5002/users")
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="container">
      <h1>User Management System</h1>
      <button>Add User</button>

      <table>
        <thead>
  <tr>
    <th>ID</th>
    <th>Name</th>
    <th>Email</th>
    <th>Age</th>
    <th>Actions</th>
  </tr>
</thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
  <td>{user.id}</td>
  <td>{user.name}</td>
  <td>{user.email}</td>
  <td>{user.age}</td>
  <td>
    <button onClick={() => alert("Edit User")}>
  Edit
</button>
    <button onClick={() => alert("Delete User")}>
  Delete
</button>
  </td>
</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;