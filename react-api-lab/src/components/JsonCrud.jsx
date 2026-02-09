import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/users";

function JsonCrud() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // GET
  const fetchUsers = () => {
    axios.get(API).then((res) => setUsers(res.data));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // POST
  const addUser = () => {
    axios.post(API, { name, email }).then(() => {
      fetchUsers();
      setName("");
      setEmail("");
    });
  };

  // DELETE
  const deleteUser = (id) => {
    axios.delete(`${API}/${id}`).then(fetchUsers);
  };

  // PUT (Update full)
  const updateUser = (id) => {
    axios.put(`${API}/${id}`, { name: "Updated Name", email: "updated@gmail.com" })
      .then(fetchUsers);
  };

  // PATCH (Partial update)
  const patchUser = (id) => {
    axios.patch(`${API}/${id}`, { name: "Patched Name" })
      .then(fetchUsers);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>JSON Server CRUD</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ marginLeft: "10px" }}
      />
      <button onClick={addUser} style={{ marginLeft: "10px" }}>
        Add
      </button>

      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.name} — {u.email}
            <button onClick={() => deleteUser(u.id)}>Delete</button>
            <button onClick={() => updateUser(u.id)}>PUT</button>
            <button onClick={() => patchUser(u.id)}>PATCH</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default JsonCrud;
