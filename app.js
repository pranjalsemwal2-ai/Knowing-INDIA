/* Knowing India v1.2 — plain JavaScript + Leaflet
   Map boundaries: udit-001/india-maps-data (GeoJSON via jsDelivr).
   State/UT directory cross-check: india.gov.in State / UT directory.
   Individual fact sheets are an educational starter and should be source-checked
   before formal publication; links point users to official government resources. */
const GEOJSON_URL = "https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@2884453/geojson/india.geojson";

const regions = [
 {name:"Andhra Pradesh",type:"State",capital:"Amaravati",languages:"Telugu",known:"Coastline, temples and classical arts",places:["Tirupati","Visakhapatnam","Araku Valley"],food:"Pulihora, gongura pachadi and spicy coastal dishes.",intro:"A southeastern state known for its long Bay of Bengal coastline, historic temples, fertile river deltas and Telugu culture.",official:"https://www.ap.gov.in/"},
 {name:"Arunachal Pradesh",type:"State",capital:"Itanagar",languages:"English; many indigenous languages",known:"Eastern Himalayas and rich tribal cultures",places:["Tawang","Ziro Valley","Namdapha National Park"],food:"Thukpa, momos and local bamboo-shoot dishes.",intro:"India's northeastern frontier is home to Himalayan landscapes, diverse indigenous communities and exceptional biodiversity.",official:"https://arunachalpradesh.gov.in/"},
 {name:"Assam",type:"State",capital:"Dispur",languages:"Assamese; Bengali and Bodo in relevant areas",known:"Tea gardens, Brahmaputra and wildlife",places:["Kaziranga National Park","Majuli","Sivasagar"],food:"Khar, masor tenga and pitha.",intro:"Set around the Brahmaputra Valley, Assam is celebrated for tea, silk, river islands and wildlife habitats.",official:"https://assam.gov.in/"},
 {name:"Bihar",type:"State",capital:"Patna",languages:"Hindi; Urdu and regional languages",known:"Ancient learning and Buddhist heritage",places:["Bodh Gaya","Nalanda","Rajgir"],food:"Litti chokha, sattu preparations and thekua.",intro:"One of the great centres of ancient Indian learning, Bihar contains important Buddhist, Jain and historic sites.",official:"https://state.bihar.gov.in/"},
 {name:"Chhattisgarh",type:"State",capital:"Raipur",languages:"Hindi; Chhattisgarhi",known:"Forests, waterfalls and tribal heritage",places:["Chitrakote Falls","Barnawapara","Sirpur"],food:"Chila, fara and local rice-based dishes.",intro:"A central Indian state with extensive forests, mineral resources, waterfalls and distinctive folk traditions.",official:"https://cgstate.gov.in/"},
 {name:"Goa",type:"State",capital:"Panaji",languages:"Konkani; Marathi and English are also used",known:"Beaches, Portuguese-era heritage and cuisine",places:["Old Goa","Dudhsagar Falls","Palolem"],food:"Fish curry rice, bebinca and xacuti.",intro:"India's smallest state by area is known for its Arabian Sea beaches, layered heritage and lively arts and food scene.",official:"https://www.goa.gov.in/"},
 {name:"Gujarat",type:"State",capital:"Gandhinagar",languages:"Gujarati",known:"Crafts, commerce and the Rann of Kutch",places:["Rann of Kutch","Statue of Unity","Gir National Park"],food:"Dhokla, undhiyu and thepla.",intro:"Western India's Gujarat combines a long coastline, historic trade centres, crafts, wildlife and important pilgrimage sites.",official:"https://gujaratindia.gov.in/"},
 {name:"Haryana",type:"State",capital:"Chandigarh",languages:"Hindi; Haryanvi widely spoken",known:"Agriculture, sports and historic Kurukshetra",places:["Kurukshetra","Sultanpur National Park","Morni Hills"],food:"Bajra roti, kadhi and seasonal dairy-based dishes.",intro:"Surrounding much of Delhi, Haryana is known for agriculture, sporting talent and sites associated with Indian history.",official:"https://haryana.gov.in/"},
 {name:"Himachal Pradesh",type:"State",capital:"Shimla (summer); Dharamshala (winter)",languages:"Hindi; Pahari languages",known:"Himalayan valleys and mountain culture",places:["Shimla","Spiti Valley","Great Himalayan National Park"],food:"Dham, siddu and madra.",intro:"A Himalayan state of mountain towns, high-altitude deserts, forests, orchards and distinctive regional traditions.",official:"https://himachal.nic.in/"},
 {name:"Jharkhand",type:"State",capital:"Ranchi",languages:"Hindi; Santali, Nagpuri and other regional languages",known:"Plateaus, forests and mineral wealth",places:["Betla National Park","Hundru Falls","Deoghar"],food:"Dhuska, thekua and regional rice dishes.",intro:"The Chota Nagpur Plateau shapes Jharkhand's landscapes, waterfalls, forests and rich Adivasi cultures.",official:"https://www.jharkhand.gov.in/"},
 {name:"Karnataka",type:"State",capital:"Bengaluru",languages:"Kannada",known:"Technology, heritage and Western Ghats",places:["Hampi","Mysuru Palace","Coorg"],food:"Bisi bele bath, ragi mudde and Mysore pak.",intro:"Karnataka ranges from the technology hub of Bengaluru to ancient Vijayanagara ruins, coffee hills and coastal landscapes.",official:"https://www.karnataka.gov.in/"},
 {name:"Kerala",type:"State",capital:"Thiruvananthapuram",languages:"Malayalam",known:"Backwaters, Western Ghats and high literacy",places:["Alappuzha","Munnar","Fort Kochi"],food:"Appam and stew, puttu-kadala and sadya.",intro:"On India's southwestern coast, Kerala is known for backwaters, tropical landscapes, Ayurveda traditions and diverse cuisine.",official:"https://kerala.gov.in/"},
 {name:"Madhya Pradesh",type:"State",capital:"Bhopal",languages:"Hindi",known:"Central India, temples and tiger reserves",places:["Khajuraho","Sanchi","Kanha National Park"],food:"Poha-jalebi, dal bafla and bhutte ka kees.",intro:"Often called the heart of India, Madhya Pradesh has ancient monuments, forest reserves and varied landscapes.",official:"https://mp.gov.in/"},
 {name:"Maharashtra",type:"State",capital:"Mumbai",languages:"Marathi",known:"Mumbai, forts and varied landscapes",places:["Ajanta Caves","Gateway of India","Mahabaleshwar"],food:"Puran poli, misal pav and vada pav.",intro:"From India's financial capital to the Sahyadri ranges and Deccan plateau, Maharashtra brings together industry and heritage.",official:"https://www.maharashtra.gov.in/"},
 {name:"Manipur",type:"State",capital:"Imphal",languages:"Manipuri (Meitei); English",known:"Classical dance, Loktak Lake and polo heritage",places:["Loktak Lake","Kangla Fort","Keibul Lamjao National Park"],food:"Eromba, singju and chamthong.",intro:"A northeastern state with a strong performing-arts tradition, distinctive cuisine and the unique floating phumdis of Loktak Lake.",official:"https://manipur.gov.in/"},
 {name:"Meghalaya",type:"State",capital:"Shillong",languages:"English; Khasi and Garo widely spoken",known:"Living root bridges and monsoon landscapes",places:["Cherrapunji","Mawlynnong","Dawki"],food:"Jadoh, tungrymbai and dohneiiong.",intro:"The 'abode of clouds' is famous for rain-soaked hills, caves, living root bridges and Khasi, Garo and Jaintia cultures.",official:"https://meghalaya.gov.in/"},
 {name:"Mizoram",type:"State",capital:"Aizawl",languages:"Mizo; English",known:"Green hills and community traditions",places:["Aizawl","Reiek","Phawngpui"],food:"Bai, sawhchiar and local bamboo-shoot dishes.",intro:"A hilly northeastern state with forested ridges, vibrant community life and distinctive Mizo traditions.",official:"https://mizoram.gov.in/"},
 {name:"Nagaland",type:"State",capital:"Kohima",languages:"English; Nagamese and Naga languages",known:"Naga heritage and Hornbill Festival",places:["Kohima War Cemetery","Kisama Heritage Village","Dzukou Valley"],food:"Smoked pork, axone-based dishes and sticky rice.",intro:"Nagaland's hills are home to diverse Naga communities, rich oral traditions, crafts and celebrated festivals.",official:"https://nagaland.gov.in/"},
 {name:"Odisha",type:"State",capital:"Bhubaneswar",languages:"Odia",known:"Temple architecture, crafts and coastline",places:["Konark Sun Temple","Puri","Chilika Lake"],food:"Pakhala bhata, dalma and chhena poda.",intro:"Odisha's eastern coast is home to remarkable temple architecture, classical dance, crafts and rich wetland ecosystems.",official:"https://odisha.gov.in/"},
 {name:"Punjab",type:"State",capital:"Chandigarh",languages:"Punjabi",known:"Farming, Sikh heritage and music",places:["Golden Temple","Jallianwala Bagh","Anandpur Sahib"],food:"Makki di roti and sarson da saag, chole and lassi.",intro:"The land of five rivers is known for its agricultural landscape, Sikh heritage, energetic music and generous food culture.",official:"https://punjab.gov.in/"},
 {name:"Rajasthan",type:"State",capital:"Jaipur",languages:"Hindi; Rajasthani languages",known:"Desert landscapes, forts and folk arts",places:["Jaipur","Jaisalmer Fort","Udaipur"],food:"Dal baati churma, gatte ki sabzi and ker sangri.",intro:"India's largest state by area is famed for desert scenery, historic forts, palaces, crafts and colourful festivals.",official:"https://rajasthan.gov.in/"},
 {name:"Sikkim",type:"State",capital:"Gangtok",languages:"English, Nepali and other recognised languages",known:"Kanchenjunga views and Himalayan biodiversity",places:["Gangtok","Tsomgo Lake","Khangchendzonga National Park"],food:"Momos, thukpa and gundruk.",intro:"A small Himalayan state with dramatic mountain scenery, monasteries, rich biodiversity and a strong conservation focus.",official:"https://sikkim.gov.in/"},
 {name:"Tamil Nadu",type:"State",capital:"Chennai",languages:"Tamil",known:"Dravidian temples, classical arts and coastline",places:["Madurai Meenakshi Temple","Mahabalipuram","Ooty"],food:"Idli, dosa, pongal and Chettinad cuisine.",intro:"Tamil Nadu preserves a celebrated Tamil literary and cultural tradition, grand temple architecture and varied coastal and hill landscapes.",official:"https://www.tn.gov.in/"},
 {name:"Telangana",type:"State",capital:"Hyderabad",languages:"Telugu; Urdu",known:"Deccan heritage, technology and cuisine",places:["Charminar","Golconda Fort","Ramappa Temple"],food:"Hyderabadi biryani, sarva pindi and haleem.",intro:"Telangana blends the historic Deccan city of Hyderabad with forts, temples, lakes and a growing technology sector.",official:"https://www.telangana.gov.in/"},
 {name:"Tripura",type:"State",capital:"Agartala",languages:"Bengali, Kokborok and English",known:"Palaces, bamboo crafts and indigenous cultures",places:["Ujjayanta Palace","Neermahal","Unakoti"],food:"Mui borok, chakhwi and bamboo-shoot dishes.",intro:"A northeastern state with forested hills, royal-era architecture, archaeological sites and diverse communities.",official:"https://tripura.gov.in/"},
 {name:"Uttar Pradesh",type:"State",capital:"Lucknow",languages:"Hindi; Urdu",known:"Historic cities, pilgrimage and the Taj Mahal",places:["Taj Mahal, Agra","Varanasi ghats","Fatehpur Sikri"],food:"Awadhi kebabs, kachori-sabzi and peda.",intro:"A populous northern state with major centres of pilgrimage, Mughal-era monuments, historic cities and rich Awadhi cuisine.",official:"https://up.gov.in/"},
 {name:"Uttarakhand",type:"State",capital:"Dehradun (winter); Gairsain (summer)",languages:"Hindi; Garhwali and Kumaoni widely spoken",known:"Himalayas, pilgrimage routes and forests",places:["Valley of Flowers","Rishikesh","Nainital"],food:"Kafuli, aloo ke gutke and bal mithai.",intro:"Known as Devbhoomi, Uttarakhand is home to Himalayan peaks, river valleys, pilgrimage towns and protected wildlife habitats.",official:"https://uk.gov.in/"},
 {name:"West Bengal",type:"State",capital:"Kolkata",languages:"Bengali; English and Nepali in relevant areas",known:"Literature, arts, the Himalayas and the Sundarbans",places:["Victoria Memorial","Darjeeling","Sundarbans National Park"],food:"Macher jhol, shorshe ilish and rasgulla.",intro:"From the cultural capital of Kolkata to Himalayan Darjeeling and the Sundarbans delta, West Bengal spans remarkable landscapes.",official:"https://wb.gov.in/"},
 {name:"Andaman and Nicobar Islands",type:"Union Territory",capital:"Port Blair (Sri Vijaya Puram)",languages:"Hindi, English and several regional languages",known:"Island ecosystems, marine life and freedom history",places:["Cellular Jail","Swaraj Dweep","Mahatma Gandhi Marine National Park"],food:"Seafood and coconut-based island dishes.",intro:"An island territory in the Bay of Bengal known for marine biodiversity, beaches and important chapters of India's freedom struggle.",official:"https://andaman.gov.in/"},
 {name:"Chandigarh",type:"Union Territory",capital:"Chandigarh",languages:"Hindi, Punjabi and English",known:"Planned architecture and urban design",places:["Capitol Complex","Rock Garden","Sukhna Lake"],food:"Punjabi and North Indian cuisine.",intro:"A planned modern city serving as the capital of both Punjab and Haryana, Chandigarh is known for architecture and green spaces.",official:"https://chandigarh.gov.in/"},
 {name:"Dadra and Nagar Haveli and Daman and Diu",type:"Union Territory",capital:"Daman",languages:"Gujarati, Hindi and regional languages",known:"Coastal heritage and tribal traditions",places:["Diu Fort","Devka Beach","Dudhni Lake"],food:"Gujarati-influenced coastal dishes and seafood.",intro:"This union territory brings together the coastal districts of Daman and Diu with the inland region of Dadra and Nagar Haveli.",official:"https://ddd.gov.in/"},
 {name:"Delhi",type:"Union Territory",capital:"New Delhi",languages:"Hindi; Punjabi, Urdu and English widely used",known:"National institutions, monuments and food",places:["Red Fort","Humayun's Tomb","Qutub Minar"],food:"Chaat, parathas and kebabs.",intro:"India's National Capital Territory layers ancient cities, national institutions, celebrated monuments and a diverse food scene.",official:"https://delhi.gov.in/"},
 {name:"Jammu and Kashmir",type:"Union Territory",capital:"Srinagar (summer); Jammu (winter)",languages:"Kashmiri, Dogri, Urdu, Hindi and English",known:"Mountain valleys, lakes and crafts",places:["Dal Lake","Gulmarg","Mughal Gardens"],food:"Rogan josh, kahwa and wazwan dishes.",intro:"A Himalayan union territory with celebrated mountain landscapes, lakes, gardens, crafts and a distinctive culinary tradition.",official:"https://jk.gov.in/"},
 {name:"Ladakh",type:"Union Territory",capital:"Leh",languages:"Ladakhi, Hindi and English",known:"High-altitude desert and Buddhist monasteries",places:["Pangong Tso","Thiksey Monastery","Nubra Valley"],food:"Thukpa, skyu and butter tea.",intro:"A high-altitude Himalayan region known for stark desert landscapes, Buddhist monasteries and distinctive mountain cultures.",official:"https://ladakh.gov.in/"},
 {name:"Lakshadweep",type:"Union Territory",capital:"Kavaratti",languages:"Malayalam; Jeseri and Mahl in relevant islands",known:"Coral atolls and marine biodiversity",places:["Agatti","Bangaram","Kavaratti"],food:"Tuna and coconut-based island cuisine.",intro:"India's smallest union territory by area is an archipelago of coral islands and lagoons in the Arabian Sea.",official:"https://lakshadweep.gov.in/"},
 {name:"Puducherry",type:"Union Territory",capital:"Puducherry",languages:"Tamil, Telugu, Malayalam, English and French heritage",known:"Coastal promenades and French-era architecture",places:["White Town","Auroville","Paradise Beach"],food:"Tamil cuisine with French-influenced bakery traditions.",intro:"A union territory of four geographically separate districts, known for coastal towns, heritage architecture and spiritual communities.",official:"https://py.gov.in/"}
];

const aliases = {
 "andaman & nicobar islands":"andaman and nicobar islands","andaman and nicobar":"andaman and nicobar islands",
 "dadra and nagar haveli":"dadra and nagar haveli and daman and diu","dadra & nagar haveli and daman & diu":"dadra and nagar haveli and daman and diu",
 "nct of delhi":"delhi","national capital territory of delhi":"delhi","orissa":"odisha","uttaranchal":"uttarakhand",
 "jammu & kashmir":"jammu and kashmir","pondicherry":"puducherry","telengana":"telangana"
};
const normalize = s => String(s||"").toLowerCase().trim().replace(/[’']/g,"").replace(/&/g,"and").replace(/[^a-z0-9]+/g," ").trim();
function matchRegion(name){
 const key=normalize(name);
 const alias=aliases[key] ? normalize(aliases[key]) : key;
 return regions.find(r=>normalize(r.name)===alias || normalize(r.name)===key);
}
function featureName(feature){
 const p=feature && feature.properties ? feature.properties : {};
 // Prefer any property value that matches one of the 28 states / 8 UT profiles.
 // GeoJSON providers use different field names (ST_NM, st_nm, state_name, etc.).
 const preferredKeys=["ST_NM","st_nm","STATE_NAME","state_name","stateName","STATE","state","State","NAME_1","name_1","NAME_2","name_2","NAME_UT","UT","UT_NAME","shapeName","admin1Name","name","NAME","NAME_0","name_0"];
 const values=[];
 for(const k of preferredKeys){
  const v=p[k];
  if(typeof v==="string" && v.trim()) values.push(v.trim());
 }
 // Some boundary files use an unfamiliar property key, so inspect all string values too.
 for(const v of Object.values(p)) if(typeof v==="string" && v.trim() && !values.includes(v.trim())) values.push(v.trim());
 for(const val of values){
  if(normalize(val)==="india") continue;
  const region=matchRegion(val);
  if(region) return region.name;
 }
 // Fallback to a plausible region-like label, never show the country name as a state.
 for(const val of values){
  if(normalize(val)!=="india" && val.length<90) return val;
 }
 return "Unmatched region";
}
const map = L.map("map",{zoomControl:true,scrollWheelZoom:false,attributionControl:true}).setView([22.8,82.2],4.4);
map.attributionControl.setPrefix('<a href="https://leafletjs.com/" target="_blank" rel="noopener">Leaflet</a>');
let geoLayer=null, selectedLayer=null, selectedRegion=null, allLayers=[];
const defaultStyle={color:"#fffdf8",weight:1.4,opacity:1,fillColor:"#dce8d6",fillOpacity:.95};
function styleFor(feature){
 const r=matchRegion(featureName(feature));
 return { ...defaultStyle, fillColor:r && r.type==="Union Territory" ? "#f4dfc3" : "#dce8d6" };
}
function layerForRegion(regionName){
 const found=allLayers.find(x=>matchRegion(x.name)?.name===matchRegion(regionName)?.name);
 if(found) selectLayer(found.layer,found.name);
 else showToast("Map shape for this region wasn't matched. Try the search list.");
}
function selectLayer(layer, name){
 const region=matchRegion(name);
 if(!region){showToast("Profile coming soon for: "+name);return;}
 if(selectedLayer && geoLayer) geoLayer.resetStyle(selectedLayer);
 selectedLayer=layer; selectedRegion=region;
 layer.setStyle({color:"#a85c1b",weight:2.2,fillColor:"#ed8a2e",fillOpacity:1});
 if(layer.bringToFront) layer.bringToFront();
 renderProfile(region);
 try{map.fitBounds(layer.getBounds(),{padding:[25,25],maxZoom:6,animate:true});}catch(e){}
}
function renderProfile(r){
 document.getElementById("emptyState").classList.add("hidden");
 document.getElementById("stateProfile").classList.remove("hidden");
 document.getElementById("stateTag").textContent=r.type.toUpperCase()+" PROFILE";
 document.getElementById("stateName").textContent=r.name;
 document.getElementById("stateIntro").textContent=r.intro;
 document.getElementById("stateCapital").textContent=r.capital;
 document.getElementById("stateLanguages").textContent=r.languages;
 document.getElementById("stateKnownFor").textContent=r.known;
 document.getElementById("stateFood").textContent=r.food;
 document.getElementById("stateCode").textContent=r.type==="State"?"STATE PROFILE":"UNION TERRITORY";
 document.getElementById("statePlaces").replaceChildren(...r.places.map(p=>{const s=document.createElement("span");s.className="chip";s.textContent=p;return s;}));
 const link=document.getElementById("officialLink");link.href=r.official;link.textContent="Official website ↗";
}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2600);}
function handleSearch(){
 const val=document.getElementById("stateSearch").value.trim();
 if(!val){showToast("Type a state or union territory name first.");return;}
 const exact=matchRegion(val);
 const partial=regions.find(r=>normalize(r.name).includes(normalize(val)));
 const r=exact||partial;
 if(!r){showToast("No match found. Try another spelling.");return;}
 const feature=allLayers.find(x=>matchRegion(x.name)?.name===r.name);
 if(feature)selectLayer(feature.layer,feature.name); else renderProfile(r);
 document.getElementById("searchSuggestions").classList.add("hidden");
 document.getElementById("stateSearch").value=r.name;
}
const searchInput=document.getElementById("stateSearch"), suggestions=document.getElementById("searchSuggestions");
searchInput.addEventListener("input",()=>{
 const q=normalize(searchInput.value);
 if(!q){suggestions.classList.add("hidden");return;}
 const matches=regions.filter(r=>normalize(r.name).includes(q)).slice(0,7);
 suggestions.replaceChildren(...matches.map(r=>{
   const b=document.createElement("button");b.type="button";b.className="suggestion";b.textContent=r.name;
   const small=document.createElement("small");small.textContent=r.type==="State"?"STATE":"UT";b.appendChild(small);
   b.addEventListener("click",()=>{searchInput.value=r.name;handleSearch();});return b;
 }));
 suggestions.classList.toggle("hidden",matches.length===0);
});
document.getElementById("searchBtn").addEventListener("click",handleSearch);
searchInput.addEventListener("keydown",e=>{if(e.key==="Enter")handleSearch();if(e.key==="Escape")suggestions.classList.add("hidden");});
document.addEventListener("click",e=>{if(!e.target.closest(".search-control"))suggestions.classList.add("hidden");});
document.querySelectorAll("[data-search]").forEach(btn=>btn.addEventListener("click",()=>{
 searchInput.value=btn.dataset.search;handleSearch();document.getElementById("explore").scrollIntoView({behavior:"smooth"});
}));
document.getElementById("resetMap").addEventListener("click",()=>{
 if(selectedLayer&&geoLayer)geoLayer.resetStyle(selectedLayer);
 selectedLayer=null;selectedRegion=null;map.setView([22.8,82.2],4.4);
 document.getElementById("stateProfile").classList.add("hidden");document.getElementById("emptyState").classList.remove("hidden");
 document.getElementById("stateCode").textContent="IN — 001";searchInput.value="";
});
document.getElementById("globalBtn").addEventListener("click",()=>showToast("Global Explorer is planned for a future version."));
async function loadMap(){
 try{
  const response=await fetch(GEOJSON_URL);
  if(!response.ok)throw new Error("Map data request failed ("+response.status+")");
  const data=await response.json();
  geoLayer=L.geoJSON(data,{
   style:styleFor,
   onEachFeature:(feature,layer)=>{
    const name=featureName(feature);allLayers.push({name,layer});
    layer.bindTooltip(name,{sticky:true,direction:"top",className:"bharat-tooltip"});
    layer.on({
     mouseover:e=>{
      const target=e.target;
      // A small visual lift follows the pointer; only the hovered region moves.
      if(target._path) target._path.classList.add("state-hover");
      if(target.bringToFront) target.bringToFront();
      if(target!==selectedLayer) target.setStyle({fillColor:"#f4c27e",weight:2});
     },
     mouseout:e=>{
      const target=e.target;
      if(target._path) target._path.classList.remove("state-hover");
      if(target!==selectedLayer) geoLayer.resetStyle(target);
     },
     click:e=>selectLayer(e.target,name),
     keydown:e=>{if(e.originalEvent.key==="Enter")selectLayer(e.target,name);}
    });
   }
  }).addTo(map);
  document.querySelector(".map-loading")?.remove();
  const bounds=geoLayer.getBounds();if(bounds.isValid())map.fitBounds(bounds,{padding:[12,12]});
  setTimeout(()=>map.invalidateSize(),120);
  // Keep the search usable even if a boundary file omits a feature.
  if(!allLayers.length)throw new Error("The map file did not contain any regions.");
 }catch(error){
  document.querySelector(".map-loading")?.remove();
  const fallback=document.createElement("div");fallback.className="map-error";
  fallback.innerHTML='<strong>Map boundaries could not load.</strong><span>You can still explore region profiles using search. Check your internet connection, then refresh.</span><button type="button" id="retryMap">Retry map</button>';
  document.getElementById("map").appendChild(fallback);
  document.getElementById("retryMap").addEventListener("click",()=>{fallback.remove();const loader=document.createElement("div");loader.className="map-loading";loader.innerHTML='<span class="spinner"></span><strong>Preparing the atlas…</strong><small>Loading state boundaries</small>';document.getElementById("map").appendChild(loader);loadMap();});
  console.error("Knowing India map load:",error);
 }
}
loadMap();

// Gentle cursor-following 3D tilt for the hero artwork.
(() => {
 const art = document.querySelector('.hero-art');
 if (!art || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const maxTilt = 5;
 art.addEventListener('pointermove', (event) => {
  if (event.pointerType === 'touch') return;
  const rect = art.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  const rotateY = (x - 0.5) * maxTilt * 2;
  const rotateX = (0.5 - y) * maxTilt * 2;
  art.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
 });
 art.addEventListener('pointerleave', () => {
  art.style.transform = '';
 });
})();
