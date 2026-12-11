import fs from 'fs';import path from 'path';
import Home from '../components/Home';
export const dynamic='force-dynamic';
export default function Page(){const d=JSON.parse(fs.readFileSync(path.join(process.cwd(),'data/site.json'),'utf8'));return<Home d={d}/>;}
