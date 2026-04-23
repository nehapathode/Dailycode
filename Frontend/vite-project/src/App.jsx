import React from "react";
import axios from "axios";

function App() {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");

  console.log(username, password);

  axios.post("http://localhost:5000/login", { username, password }).then((res) => {
      alert(res.data);
      

    
    }).catch((err) => {
      console.log(err);
    });

  return (
    <div>
      <form action="">
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default App; 