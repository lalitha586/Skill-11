import { useState, useEffect } from "react";

function LocalUserList() {

  const [users, setUsers] = useState([]);
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {

    fetch("/users.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch local users");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoadingStatus(false);
      })
      .catch((error) => {
        setErrorMsg(error.message);
        setLoadingStatus(false);
      });

  }, []);

  if (loadingStatus) return <p>Loading local users...</p>;
  if (errorMsg) return <p>Error: {errorMsg}</p>;

  return (
    <div>
      <h2>Local Users</h2>

      {users.map((user) => (
        <div key={user.id}>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Phone:</b> {user.phone}</p>
          <hr/>
        </div>
      ))}

    </div>
  );
}

export default LocalUserList;