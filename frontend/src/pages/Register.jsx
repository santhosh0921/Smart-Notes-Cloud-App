import { useState } from "react";
import api from "../services/api";

export default function Register(){
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const register = async()=>{
    await api.post("/auth/register",{name,email,password});
    window.location="/";
  }

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="name" onChange={e=>setName(e.target.value)}/>
      <input placeholder="email" onChange={e=>setEmail(e.target.value)}/>
      <input placeholder="password" type="password" onChange={e=>setPassword(e.target.value)}/>
      <button onClick={register}>Register</button>
    </div>
  );
}