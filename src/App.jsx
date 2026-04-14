import { useEffect, useState } from "react";

const s = {
  page: {
    margin: "40px auto",
    maxWidth: 400,
    padding: "25px 25px",
  },
  card: {
    border: "1px solid #aaa",
    padding: "5px 10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
};

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(function () {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network Error");
        }
        return res.json();
      })
      .then((data) => {
        console.log(data);
        setUsers(data.slice(0, 5));
        setLoading(false);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (loading)
    return (
      <div style={{ ...s.page }}>
        <p style={s.tag}>B3 · P2 — Fetch on Load</p>
        <p style={s.loader}>Fetching users...</p>
      </div>
    );
  if (error)
    return (
      <div style={{ ...s.page }}>
        <p style={s.tag}>B3 · P2 — Fetch on Load</p>
        <p style={s.err}>Error: {error}</p>
      </div>
    );

  return (
    <div style={s.page}>
      <h1>Fetch on Load - useEffect</h1>
      {users.map((user) => (
        <div style={s.card} key={user.id}>
          <div>
            <p>{user.name}</p>
            <p>{user.email}</p>
          </div>
          <div>
            <p>{user.company.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
