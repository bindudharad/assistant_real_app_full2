'use client'
import { useEffect,useState } from 'react'
export default function HealthDashboard(){
  const [rep,setRep]=useState(null)
  useEffect(()=>{ fetch('/api/health/report').then(r=>r.json()).then(j=>setRep(j.report||null)) },[])
  return (
    <div>
      <h2>Health</h2>
      <pre>{JSON.stringify(rep,null,2)}</pre>
    </div>
  )
}
