import './globals.css';
import site from '../data/site.json';
const url=process.env.NEXT_PUBLIC_SITE_URL||'https://www.example.com';
const title='Unity Tiles | Tiles, Adhesives, CP Fittings & Sanitaryware in Kodakara, Thrissur';
const description='Complete tile & bathroom solutions from one of Kodakara’s largest display showrooms. Branches in Kodakara (Thrissur) and Erimayur, Alathur (Palakkad). Since 2009.';
export const metadata={metadataBase:new URL(url),title,description,keywords:['tiles Thrissur','tiles Kodakara','sanitaryware Palakkad','CP fittings','tile adhesives','Unity Tiles'],alternates:{canonical:'/'},openGraph:{title,description,url,siteName:'Unity Tiles',type:'website',images:['/images/hero-1.jpg']},twitter:{card:'summary_large_image',title,description},icons:{icon:'/images/logo.png'}};
export default function RootLayout({children}){
const ld={'@context':'https://schema.org','@type':'HomeGoodsStore',name:'Unity Tiles',url,telephone:site.phone,foundingDate:'2009',description,address:[{'@type':'PostalAddress',addressLocality:'Kodakara, Thrissur',addressRegion:'Kerala',addressCountry:'IN'},{'@type':'PostalAddress',addressLocality:'Erimayur, Alathur, Palakkad',addressRegion:'Kerala',addressCountry:'IN'}]};
return(<html lang="en"><head>
<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet"/>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/></head><body>{children}</body></html>);}
