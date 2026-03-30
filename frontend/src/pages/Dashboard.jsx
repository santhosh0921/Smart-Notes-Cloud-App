import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard(){
  const [notes,setNotes]=useState([]);
  const [title,setTitle]=useState("");
  const [content,setContent]=useState("");

  const token = localStorage.getItem("token");

  useEffect(()=>{
    api.get("/notes",{headers:{authorization:token}})
    .then(res=>setNotes(res.data));
  },[]);

  const addNote = async()=>{
    await api.post("/notes",{title,content},{headers:{authorization:token}});
    window.location.reload();
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <input placeholder="title" onChange={e=>setTitle(e.target.value)}/>
      <input placeholder="content" onChange={e=>setContent(e.target.value)}/>
      <button onClick={addNote}>Add Note</button>

      {notes.map(n=> (
        <div key={n._id}>
          <h4>{n.title}</h4>
          <p>{n.content}</p>
        </div>
      ))}
    </div>
  );
}