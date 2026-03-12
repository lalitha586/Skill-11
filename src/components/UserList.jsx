import { useState, useEffect } from "react";

function UserList() {

  const [userData, setUserData] = useState([]);
  const [loadingFlag, setLoadingFlag] = useState(true);
  const [errorText, setErrorText] = useState("");

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("API Fetch Failed");
        }
        return response.json();
      })
      .then((data) => {
        setUserData(data);
        setLoadingFlag(false);
      })
      .catch((error) => {
        setErrorText(error.message);
        setLoadingFlag(false);
      });

  }, []);

  if (loadingFlag) return <p>Loading API users...</p>;
  if (errorText) return <p>Error: {errorText}</p>;

  return (
    <div>

      <h2>Users from JSONPlaceholder</h2>

      {userData.map((user) => (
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

export default UserList;