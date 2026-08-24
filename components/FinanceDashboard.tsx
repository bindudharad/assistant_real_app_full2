'use client'
import { useEffect, useState } from 'react'
export default function FinanceDashboard(){
  const [items,setItems]=useState([])
  useEffect(()=>{ fetch('/api/finance/transactions/list').then(r=>r.json()).then(j=>setItems(j.items||[])) },[])
  return (
    <div>
      <h2>Finance</h2>
      <ul>{items.map((t:any)=> <li key={t.id}>{t.merchant||t.description} — ₹{t.amount}</li>)}</ul>
    </div>
  )
}
