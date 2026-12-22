# Unity Tiles: client facts

(Checklist Step 1. Based on the Google Business Profile details and site.json.)

---

## 1.1 Kodakara (Thrissur) showroom

- Name: Unity Tiles
- Address: XVI/444A, Pulipparakkunnu, Kodakara, Kerala
- PIN: 680684
- Showroom phone: 04802720677 (in schema: +914802720677)
- Google Maps: https://www.google.com/maps/place/Unity+Tiles/@10.3513973,76.2946121,17z/data=!4m6!3m5!1s0x3ba7f847545df263:0xa8067cdd6751286e!8m2!3d10.3513973!4d76.2946121!16s%2Fg%2F11fxcg2wb2
- Geo: latitude 10.3513973, longitude 76.2946121
- site.json Maps cid: 12107501938595145838

## 1.2 Alathur (Erimayur, Palakkad) showroom

- Name: Unity Tiles
- Address: BLD NO:1/704, Bus Stop, near Thottupalam, Alathur, Erimayur-I, Kerala
- PIN: 678546
- Showroom phone: 08714691095 (in schema: +918714691095)
- Google Maps: https://www.google.com/maps?cid=3607661685872391167&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF
- Geo: latitude 10.724244, longitude 76.629717
- site.json Maps cid: 3607661685872391167

## Main call / WhatsApp number (confirmed by client)

- Call / WhatsApp: 7907808864 (in schema: +917907808864)
- Used in site.json as `phone`, `tel` and `whatsapp`
- Use the same number in the Organization schema on the home page
- Step 9.2: each branch page must also show its own showroom phone, so it matches the Google Business Profile

## 1.3 Opening hours

| Day | Kodakara | Alathur |
|---|---|---|
| Monday to Saturday | 9:15 AM – 7:30 PM | 9:00 AM – 7:30 PM |
| Sunday | Closed | Closed |

(The "Christmas Day" note on Google is only a holiday label; the hours do not change.)

## 1.4 Granite / countertops / marble / roofing / premium or imported tiles

- Status: **pending** (client answer needed)
- Currently the site only lists "Granite" and "Quartz" as floor tile types
- Do not build these pages until the client confirms:
  - /products/granite
  - /products/granite-countertops
  - /products/marble
  - /products/premium-tiles
  - /products/roofing-tiles

## 1.5 Brands (from site.json)

- Kajaria
- RAK Ceramics
- Simpolo
- Somany
- Nitco

Status: client must confirm these are actually stocked (pending). List only confirmed brands on /brands.

## 1.6 Thrissur experience centre

- Opening date: **pending**
- Address: **pending**
- Add to /locations/thrissur when it opens

## 1.7 Logo and photos

- Logo: available (`public/images/logo.png`, `public/images/logo-light.png`)
- Showroom photos: **pending**
- Product photos: **pending**

---

## Schema snippets for Step 10

Kodakara (HomeGoodsStore):

```json
"telephone": "+914802720677",
"address": {
  "@type": "PostalAddress",
  "streetAddress": "XVI/444A, Pulipparakkunnu",
  "addressLocality": "Kodakara",
  "addressRegion": "Kerala",
  "postalCode": "680684",
  "addressCountry": "IN"
},
"geo": { "@type": "GeoCoordinates", "latitude": 10.3513973, "longitude": 76.2946121 },
"openingHoursSpecification": [{
  "@type": "OpeningHoursSpecification",
  "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
  "opens": "09:15",
  "closes": "19:30"
}]
```

Alathur (HomeGoodsStore):

```json
"telephone": "+918714691095",
"address": {
  "@type": "PostalAddress",
  "streetAddress": "Building No 1/704, near Thottupalam Bus Stop",
  "addressLocality": "Erimayur, Alathur",
  "addressRegion": "Kerala",
  "postalCode": "678546",
  "addressCountry": "IN"
},
"geo": { "@type": "GeoCoordinates", "latitude": 10.724244, "longitude": 76.629717 },
"openingHoursSpecification": [{
  "@type": "OpeningHoursSpecification",
  "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
  "opens": "09:00",
  "closes": "19:30"
}]
```

Home (Organization): `"telephone": "+917907808864"`

---

## Notes

- Spelling of "Pulipparakkunnu": Google shows "PULIPPARAKUNNU" (one K). Use the same spelling as the showroom's Business Profile.
- Do not use the old PDF phone for Alathur (+914922223442); the Google profile number 08714691095 is correct.
- The directory address "XIII/346a" for Kodakara is wrong; XVI/444A is correct.
