'use client'
import { useState } from 'react'
export default function PanicButton(){
  const [loading,setLoading] = useState(false)
  async function sos(){
    setLoading(true)
    try{
      const res = await fetch('/api/safety/sos', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({note:'SOS from web'}) })
      const j = await res.json()
      alert(j.ok ? 'SOS sent' : ('Error: '+(j.error||'unknown')))
    }catch(e){ alert('Network error') }
    setLoading(false)
  }
  return <button onClick={sos} disabled={loading} style={{background:'#ef4444',color:'#fff',padding:'10px 18px',borderRadius:8}}>{loading?'Sending...':'SOS'}</button>
}
