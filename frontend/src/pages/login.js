import API from "../services/api";
import { useState } from "react";

function Login() {
  const [data, setData] = useState({});

  const submit = async () => {
    const res = await API.post("/auth/login", data);
    localStorage.setItem("token", res.data.token);
    window.location = "/feed";
  };

  return (
    <>
    <br></br>
      <input placeholder="Email" onChange={e=>setData({...data,email:e.target.value})}/>
      <br></br>
      <br></br>
      <input placeholder="Password" type="password" onChange={e=>setData({...data,password:e.target.value})}/>
       <br></br>
      <br></br>
      <button onClick={submit}>Login</button>
    </>
  );
}

export default Login;
