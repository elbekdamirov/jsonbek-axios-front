import axios from "axios";
import React, { useEffect, useState } from "react";
import "./Posts.scss";

const Posts = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://jsonbek.uz/api/posts")
      .then((res) => setData(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="posts" className="posts">
      <div className="container">
        <h2 className="title">Posts</h2>

        {error && <div className="error">{error?.message}</div>}
        {loading && <div className="loading">Loading...</div>}

        <div className="posts-wrapper">
          {data &&
            data.map((post) => (
              <div key={post.id} className="post-card">
                <div className="post-card__content">
                  <h3>{post.title}</h3>
                  <p>{post.body}</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Posts;
