'use client';
import {useState} from 'react';
const labels={phone:'Phone & WhatsApp',hero:'Hero slides',stats:'Strip below hero',range:'Everything for Your Space cards',moroccan:'Moroccan collection',stone:'Natural Stone collection',trust:'Trust strip',about:'About',brands:'Top brands',why:'Why choose us',showrooms:'Showrooms',testimonials:'Customer voices',projects:'Project ideas',faqs:'FAQ'};
export default function Admin(){
const[pw,setPw]=useState('');const[data,setData]=useState(null);const[key,setKey]=useState('hero');const[txt,setTxt]=useState('');const[msg,setMsg]=useState('');const[enq,setEnq]=useState(null);
const pick=(d,k)=>{setKey(k);setTxt(k==='phone'?JSON.stringify({phone:d.phone,tel:d.tel,whatsapp:d.whatsapp},null,1):JSON.stringify(d[k],null,1))};
async function login(e){e.preventDefault();setMsg('');const r=await fetch('/api/admin',{headers:{'x-admin-password':pw}});if(!r.ok)return setMsg('Wrong password');const d=await r.json();setData(d);pick(d,'hero');
const q=await fetch('/api/enquiry',{headers:{'x-admin-password':pw}});if(q.ok)setEnq(await q.json())}
async function save(){let v;try{v=JSON.parse(txt)}catch{return setMsg('Invalid JSON. Check commas and quotes.')}
const nd=key==='phone'?{...data,...v}:{...data,[key]:v};
const r=await fetch('/api/admin',{method:'PUT',headers:{'x-admin-password':pw,'Content-Type':'application/json'},body:JSON.stringify(nd)});
if(r.ok){setData(nd);setMsg('Saved. Refresh the website to see changes.')}else setMsg((await r.json()).error)}
const s={font:'14px Inter,sans-serif',maxWidth:1000,margin:'30px auto',padding:'0 16px'};
if(!data)return<form onSubmit={login} style={{...s,maxWidth:340}}><h1>Unity Tiles Admin</h1><input type="password" placeholder="Admin password" value={pw} onChange={e=>setPw(e.target.value)} style={{width:'100%',padding:10,margin:'12px 0'}}/><button style={{padding:'10px 20px'}}>Log in</button><p style={{color:'#c0262d'}}>{msg}</p></form>;
return<div style={s}><h1>Unity Tiles Admin</h1><div style={{display:'flex',gap:20,flexWrap:'wrap',marginTop:16}}>
<div style={{display:'grid',gap:4,alignContent:'start'}}>{Object.keys(labels).map(k=><button key={k} onClick={()=>pick(data,k)} style={{textAlign:'left',padding:'8px 12px',background:k===key?'#0f3d38':'#eee',color:k===key?'#fff':'#000',borderRadius:6}}>{labels[k]}</button>)}</div>
<div style={{flex:1,minWidth:280}}><h2>{labels[key]}</h2><textarea value={txt} onChange={e=>setTxt(e.target.value)} style={{width:'100%',height:380,fontFamily:'monospace',padding:10}}/>
<p><button onClick={save} style={{padding:'10px 22px',background:'#7a1420',color:'#fff',borderRadius:6}}>Save changes</button> <span>{msg}</span></p></div></div>
<h2 style={{marginTop:30}}>Enquiries ({enq?enq.length:0})</h2>{enq&&enq.map((e,i)=><p key={i} style={{borderBottom:'1px solid #ddd',padding:'6px 0'}}><b>{e.name}</b> · {e.phone} · {new Date(e.at).toLocaleString()}<br/>{e.message}</p>)}</div>}
