import fs from 'fs';import path from 'path';
const f=path.join(process.cwd(),'data/site.json');
const ok=r=>r.headers.get('x-admin-password')===(process.env.ADMIN_PASSWORD||'change-this-password');
export async function GET(r){if(!ok(r))return Response.json({error:'Wrong password'},{status:401});return Response.json(JSON.parse(fs.readFileSync(f,'utf8')));}
export async function PUT(r){if(!ok(r))return Response.json({error:'Wrong password'},{status:401});
try{const b=await r.json();if(!b||typeof b!=='object'||!Array.isArray(b.hero)||!Array.isArray(b.faqs))throw 0;fs.writeFileSync(f,JSON.stringify(b,null,1));return Response.json({ok:true});}catch{return Response.json({error:'Invalid data'},{status:400});}}
