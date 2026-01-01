import API from "../services/api";
import { useState } from "react";

function Register() {
  const [data, setData] = useState({});

  const submit = async () => {
    await API.post("/auth/register", data);
    alert("Registered Successfully");
  };

  return (
    <>
    <br></br>
      <input placeholder="Name" onChange={e=>setData({...data,name:e.target.value})}/>
      <br></br>
      <br></br>
      <input placeholder="Email" onChange={e=>setData({...data,email:e.target.value})}/>
      <br></br>
      <br></br>
      <input placeholder="Password" type="password" onChange={e=>setData({...data,password:e.target.value})}/>
      <br></br>
      <br></br>
      <button onClick={submit}>Register</button>
    </>
  );
}

export default Register;
