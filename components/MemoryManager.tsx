'use client'
import { useState, useEffect } from 'react'
export default function MemoryManager(){
  const [mems,setMems]=useState([])
  useEffect(()=>load(),[])
  function load(){ fetch('/api/memory/list').then(r=>r.json()).then(j=>setMems(j.memories||[])) }
  return (
    <div>
      <h2>Memories</h2>
      <button onClick={load}>Reload</button>
      <ul>{mems.map((m:any)=><li key={m.id}>{m.title} — {m.content?.slice(0,80)}</li>)}</ul>
    </div>
  )
}
