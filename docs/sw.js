// Vite fills the version and compiled asset list during production build.
// Scope-specific caches never delete caches belonging to the original /PULSE/ site.
const PREFIX='pulse-app:'+self.registration.scope+':';
const CACHE=PREFIX+'40ebf4e447b023e6';
const FILES=["./","./assets/IBMPlexMono-Regular-C5_jWxVG.ttf","./assets/Inter-Variable-VF2RPR_K.ttf","./assets/LICENSES-BQrgOasb.txt","./assets/Manrope-Variable-DIRNzeTG.ttf","./assets/index-DCL1najd.js","./assets/index-om2QQIlV.css","./assets/pulse-coral-192-DlH6YT4I.png","./index.html","./manifest-dark.webmanifest","./manifest.webmanifest","./public/icons/icon-192.png","./public/icons/icon-512.png","./public/icons/pulse-coral-192.png","./public/icons/pulse-coral-512.png","./public/icons/pulse-metallic-192.png","./public/icons/pulse-metallic-512.png","./public/icons/pulse.svg","./public/images/branding/pulse-coral-original.jpg","./public/images/branding/pulse-metallic-original.jpg","./public/images/home-icons/books.svg","./public/images/home-icons/browser.svg","./public/images/home-icons/calendar.svg","./public/images/home-icons/camera.svg","./public/images/home-icons/clock.svg","./public/images/home-icons/contacts.svg","./public/images/home-icons/files.svg","./public/images/home-icons/mail.svg","./public/images/home-icons/maps.svg","./public/images/home-icons/messages.svg","./public/images/home-icons/music.svg","./public/images/home-icons/notes.svg","./public/images/home-icons/phone.svg","./public/images/home-icons/photos.svg","./public/images/home-icons/reminders.svg","./public/images/home-icons/settings.svg","./public/images/home-icons/weather.svg","./public/images/profiles/kerry-official.jpg","./public/images/wallpapers/kerry-metallic.svg","./public/images/wallpapers/skye-dusk.svg","./public/images/wallpapers/skye-metallic.svg"];
const ROOT=new URL(self.registration.scope);
const SHELL=new Set(FILES.map(file=>new URL(file,ROOT).href));
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)));
 self.skipWaiting();
});
self.addEventListener('activate',event=>event.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||event.request.headers.has('range')||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
 // Uploaded/recorded blobs stay in IndexedDB; never cache media or unrelated paths.
 if(!SHELL.has(url.href)&&event.request.mode!=='navigate')return;
 event.respondWith(fetch(event.request).then(response=>{
  if(response.ok&&SHELL.has(url.href)){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(event.request,copy)))}
  return response;
 }).catch(async()=>await caches.match(event.request)||
  (event.request.mode==='navigate'?await caches.match(new URL('index.html',ROOT).href):null)||
  new Response('Unavailable offline',{status:503})));
});
