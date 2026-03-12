import { useState } from "react";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";

function Dashboard() {

  const [page, setPage] = useState("home");

  return (

    <div>

      <h1>React API Dashboard</h1>

      <button onClick={() => setPage("local")}>Local Users</button>

      <button onClick={() => setPage("apiusers")}>Users API</button>

      <button onClick={() => setPage("posts")}>Fake API Posts</button>

      <hr/>

      {page === "local" && <LocalUserList />}
      {page === "apiusers" && <UserList />}
      {page === "posts" && <FakePostList />}

    </div>

  );

}

export default Dashboard;