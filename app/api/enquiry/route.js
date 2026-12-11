import fs from 'fs';import path from 'path';
const f=path.join(process.cwd(),'data/enquiries.json');
export async function GET(r){if(r.headers.get('x-admin-password')!==(process.env.ADMIN_PASSWORD||'change-this-password'))return Response.json({error:'Wrong password'},{status:401});
return Response.json(fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):[]);}
export async function POST(r){const b=await r.json().catch(()=>({}));const name=String(b.name||'').trim(),phone=String(b.phone||'').replace(/\s/g,''),message=String(b.message||'').trim();
if(name.length<2||!/^(\+91)?[6-9]\d{9}$/.test(phone))return Response.json({error:'Invalid details'},{status:400});
const list=fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):[];list.unshift({name,phone,message:message.slice(0,500),at:new Date().toISOString()});fs.writeFileSync(f,JSON.stringify(list,null,1));return Response.json({ok:true});}
