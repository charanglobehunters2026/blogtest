"use client";
import { useState } from "react";


export  default function CreatePage()
{
const [title, setTitle] = useState("");
  
const handleSubmit = async () => {
    await fetch("/api/posts", {
      method: "POST",
      body: JSON.stringify({ title })
    });

    alert("Post created!");
    setTitle("");
  };

  return (
    <div>
      <h1>Create Post</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter title"
      />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );



}