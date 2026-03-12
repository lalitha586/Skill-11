import { useState, useEffect } from "react";
import axios from "axios";

function FakePostList() {

  const [posts, setPosts] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("all");

  const loadPosts = () => {

    axios.get("https://dummyjson.com/posts")
      .then((response) => {
        setPosts(response.data.posts);
      })
      .catch((error) => {
        console.log(error);
      });

  };

  useEffect(() => {
    loadPosts();
  }, []);

  const filteredPosts =
    categoryFilter === "all"
      ? posts
      : posts.filter((post) => post.userId == categoryFilter);

  return (

    <div>

      <h2>Fake API Posts</h2>

      <button onClick={loadPosts}>Refresh</button>

      <br /><br />

      <label>Filter by UserId: </label>

      <select
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
      >
        <option value="all">All</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>

      <br /><br />

      {filteredPosts.map((post) => (

        <div key={post.id}>
          <h4>{post.title}</h4>
          <p>{post.body}</p>
          <p>UserId: {post.userId}</p>
          <hr/>
        </div>

      ))}

    </div>

  );
}

export default FakePostList;