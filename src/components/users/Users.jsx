import React, { useEffect, useState } from "react";
import "./Users.scss";
import axios from "axios";

const Users = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://jsonbek.uz/api/users")
      .then((res) => setData(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="users" className="users">
      <div className="container">
        <h2 className="title">Users</h2>

        {error && <div className="error">{error?.message}</div>}
        {loading && <div className="loading">Loading...</div>}

        <div className="users-wrapper">
          {data &&
            data.map((user) => (
              <div key={user.id} className="user-card">
                <div className="user-card__info">
                  <h3>{user.name}</h3>
                  <p className="user-card__email">{user.email}</p>
                  <p className="user-card__username">@{user.username}</p>
                  <p className="user-card__phone">{user.phone}</p>
                  <p className="user-card__bio">{user.bio}</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Users;
