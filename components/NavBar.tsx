'use client'
import Link from 'next/link'
export default function NavBar(){
  return (
    <nav style={{background:'#111827',color:'#fff',padding:'10px 16px'}}>
      <div style={{maxWidth:1100,margin:'0 auto',display:'flex',alignItems:'center',gap:12}}>
        <div style={{fontWeight:700}}>Assistant</div>
        <div style={{display:'flex',gap:10}}>
          <Link href="/"><a style={{color:'#cbd5e1'}}>Home</a></Link>
          <Link href="/finance"><a style={{color:'#cbd5e1'}}>Finance</a></Link>
          <Link href="/safety"><a style={{color:'#cbd5e1'}}>Safety</a></Link>
          <Link href="/health"><a style={{color:'#cbd5e1'}}>Health</a></Link>
          <Link href="/memory"><a style={{color:'#cbd5e1'}}>Memory</a></Link>
        </div>
      </div>
    </nav>
  )
}
