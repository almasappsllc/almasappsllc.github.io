const locationScreen=document.querySelector('#location-screen');
const scheduleScreen=document.querySelector('#schedule-screen');
const citySearch=document.querySelector('#city-search');
const suggestions=document.querySelector('#city-suggestions');
const locationError=document.querySelector('#location-error');
const tableMessage=document.querySelector('#table-message');
const methodSelect=document.querySelector('#method');
const timeZoneInput=document.querySelector('#time-zone');
const clockToggle=document.querySelector('#clock-24');
const t=(key,vars)=>NamazI18n.t(key,vars);
const prayerName=id=>t('p_'+id);
const hijriLabel=h=>`${h.day} ${NamazI18n.hijriMonth(h.month)} ${h.year} ${t('ah')}`;
const adjustmentRows=['IMSAK','FAJR','SUNRISE','DHUHR','ASR','SUNSET','MAGHRIB','ISHA','MIDNIGHT'];
let selectedPlace=null,searchTimer=null,searchResults=[],resultsFor='',searchSequence=0,shownTimes=null;
const deviceZone=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
timeZoneInput.value=deviceZone;
// Redrawn on a language change; the values typed so far are kept.
function buildAdjustments(){
  const kept=Object.fromEntries([...document.querySelectorAll('[data-adjust]')].map(input=>[input.dataset.adjust,input.value]));
  document.querySelector('#time-adjustments').innerHTML=adjustmentRows.map(id=>`<label>${prayerName(id)}<input type="number" min="-120" max="120" step="1" value="${kept[id]||0}" data-adjust="${id}"></label>`).join('');
}
buildAdjustments();
// Azerbaijan, Turkey and Germany read the 24-hour clock; English and Arabic readers the
// 12-hour one (ص/م in Arabic), as do Urdu, Gujarati, Hindi and Swahili readers. A saved choice still wins.
if(!['en','ar','ur','gu','hi','sw'].includes(NamazI18n.lang))clockToggle.checked=true;

// "How it works" beside the method: a short note on how each time is worked out, in the angles in
// use. Built here and not in the HTML, so hundreds of city pages don't each repeat the same words
// to search engines. Only in a language that has the note's text (how_* in i18n.js).
const howItWorks=(()=>{
  if(!NamazI18n.strings[NamazI18n.lang].how_link)return null;
  const toggle=document.createElement('button'),note=document.createElement('section');
  toggle.id='how-toggle';toggle.type='button';toggle.className='text-button';toggle.textContent=t('how_link');
  toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','how-it-works');
  note.id='how-it-works';note.className='how-note';note.hidden=true;note.setAttribute('aria-label',t('how_heading'));
  document.querySelector('.method-row').after(note);
  toggle.addEventListener('click',()=>{note.hidden=!note.hidden;toggle.setAttribute('aria-expanded',String(!note.hidden))});
  note.addEventListener('click',event=>{
    if(!(event.target instanceof Element&&event.target.closest('.how-settings')))return;
    const settings=document.querySelector('.settings-details');
    settings.open=true;settings.scrollIntoView({block:'start'});settings.querySelector('summary').focus({preventScroll:true});
  });
  function update(){
    const {method,fajrAngle,ishaAngle,maghribAngle}=computeSettings(),custom=method==='CUSTOM';
    const angles=custom?{fajr:Number(fajrAngle),isha:Number(ishaAngle),maghrib:Number(maghribAngle)}:NamazEngine.METHODS[method]||NamazEngine.METHODS.QUM;
    const number=new Intl.NumberFormat(NamazI18n.locale||'en'),shown=Object.fromEntries(Object.entries(angles).map(([id,angle])=>[id,number.format(angle)]));
    const maghrib=!angles.maghrib?'how_MAGHRIB_SUNSET':custom?'how_MAGHRIB_CUSTOM':'how_MAGHRIB';
    const rows=['FAJR','DHUHR','ASR','MAGHRIB','ISHA','MIDNIGHT'].map(id=>`<li><strong>${prayerName(id)}:</strong> ${t(id==='MAGHRIB'?maghrib:'how_'+id,shown)}</li>`).join('');
    note.innerHTML=`<h2>${t('how_heading')}</h2><p>${t('how_lead_'+(custom||method==='TEHRAN'?method:'QUM'))}</p><ul>${rows}</ul><p>${t('how_differ_html')}</p><p>${t('how_who_html')}</p>`;
    // The footer's link, found by name: Cloudflare hides its mailto: until a script of its own runs.
    note.querySelector('.how-contact').setAttribute('href',document.querySelector('.site-footer [data-i18n="contact"]')?.getAttribute('href')||'/');
  }
  return {toggle,update};
})();
function methodLabel(){return t('method_line_'+(['QUM','TEHRAN','CUSTOM'].includes(methodSelect.value)?methodSelect.value:'QUM'))}
const siteUrl=(location.host+location.pathname).replace(/index\.html$/,'').replace(/\/$/,'');
// A city page (/london/, built by namaz/tools/build-pages.js) names its city in the HTML.
const pageCity=(()=>{try{return JSON.parse(document.querySelector('#page-city')?.textContent||'null')}catch{return null}})();
// Whether the timetable on screen is the city page's own: its city in its time zone.
const onPageCity=()=>!!(pageCity&&selectedPlace&&selectedPlace.lat===pageCity.lat&&selectedPlace.lon===pageCity.lon&&timeZoneInput.value.trim()===pageCity.zone);
// A link to the timetable on screen, for the printed QR code or another language's page. A
// city page's own city needs only its address; any other place goes in ?lat=&lon=&city=. The
// language is in the address (/az/), so it needs no parameter.
function shareLink(base=location.href,ownPage=onPageCity()){
  const url=new URL(base.split(/[?#]/)[0]);
  if(selectedPlace&&ownPage){if(methodSelect.value==='TEHRAN')url.searchParams.set('method','TEHRAN')}
  else if(selectedPlace){url.searchParams.set('lat',Number(selectedPlace.lat).toFixed(3));url.searchParams.set('lon',Number(selectedPlace.lon).toFixed(3));url.searchParams.set('city',selectedPlace.label);const zone=timeZoneInput.value.trim();if(zone!==NamazEngine.zoneFor(selectedPlace.lat,selectedPlace.lon))url.searchParams.set('zone',zone);if(methodSelect.value!=='QUM'&&methodSelect.value!=='CUSTOM')url.searchParams.set('method',methodSelect.value)}
  return url.toString();
}
// Switching language keeps the city on screen, unless the new page is this city page's own version.
NamazI18n.carry=(href,hasOwnVersion)=>selectedPlace&&!scheduleScreen.hidden?shareLink(href,hasOwnVersion&&onPageCity()):href;
function showError(message){locationError.textContent=message;locationError.hidden=false}
function clearError(){locationError.textContent='';locationError.hidden=true}
function localDateInZone(zone){
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const value=type=>parts.find(part=>part.type===type).value;
  return `${value('year')}-${value('month')}-${value('day')}`;
}
function hideSuggestions(){suggestions.replaceChildren();suggestions.hidden=true;searchResults=[];resultsFor='';citySearch.setAttribute('aria-expanded','false')}
// One swap from the old list to the new: the list is never emptied first, so typing doesn't flicker.
function showSuggestions(nodes){suggestions.replaceChildren(...nodes);suggestions.scrollTop=0;suggestions.hidden=false;citySearch.setAttribute('aria-expanded','true')}
const suggestionMessage=text=>Object.assign(document.createElement('p'),{className:'suggestion-message',textContent:text});
function openSchedule(){locationScreen.hidden=true;scheduleScreen.hidden=false;clearError();whenIdle(printTools)}
function openLocation(){hideSuggestions();scheduleScreen.hidden=true;locationScreen.hidden=false;showSavedCity();whenIdle(()=>NamazEngine.prepareSearch())}
// The city search is always the first screen; a returning visitor's city waits there as one tap.
function showSavedCity(){
  const card=document.querySelector('#saved-city');card.hidden=!selectedPlace;if(!selectedPlace)return;
  const [name,...rest]=selectedPlace.label.split(', ');
  document.querySelector('#saved-city-name').textContent=name;document.querySelector('#saved-city-region').textContent=rest.join(', ');
}
const whenIdle=task=>'requestIdleCallback' in window?requestIdleCallback(()=>task(),{timeout:2000}):setTimeout(task,500);
// The printed sheet's QR code and its link's time zone; loaded after the timetable shows.
function printTools(){return Promise.all([NamazEngine.loadScript('vendor/qrcode.js'),NamazEngine.loadScript('vendor/tz-lookup.js')])}
function rememberPreferences(){
  if(!selectedPlace)return;
  const preferences={
    // A city page doesn't replace the visitor's own saved city (only a first visit saves it).
    place:onPageCity()&&savedPlace?savedPlace:selectedPlace,method:methodSelect.value,fajrAngle:document.querySelector('#fajr-angle').value,
    ishaAngle:document.querySelector('#isha-angle').value,maghribAngle:document.querySelector('#maghrib-angle').value,
    highLat:document.querySelector('#high-lat').value,zone:timeZoneInput.value,
    showImsak:document.querySelector('#show-imsak').checked,imsakOffset:document.querySelector('#imsak-offset').value,clock24:clockToggle.checked,
    offsets:Object.fromEntries([...document.querySelectorAll('[data-adjust]')].map(input=>[input.dataset.adjust,input.value]))
  };
  try{localStorage.setItem('namaz-site-page',JSON.stringify(preferences))}catch{}
}
function restorePreferences(preferences){
  if(!preferences||!preferences.place)return false;
  selectedPlace=preferences.place;
  methodSelect.value=preferences.method||'QUM';
  document.querySelector('#fajr-angle').value=preferences.fajrAngle||'16';
  document.querySelector('#isha-angle').value=preferences.ishaAngle||'14';
  document.querySelector('#maghrib-angle').value=preferences.maghribAngle||'4';
  document.querySelector('#custom-angles').hidden=methodSelect.value!=='CUSTOM';
  document.querySelector('#high-lat').value=preferences.highLat||'AUTO';
  timeZoneInput.value=preferences.zone||deviceZone;
  document.querySelector('#show-imsak').checked=!!preferences.showImsak;
  // Imsak 10 minutes before Fajr by default; a saved 0 was the old default (Imsak = Fajr), so it moves too.
  document.querySelector('#imsak-offset').value=Number(preferences.imsakOffset)>0?preferences.imsakOffset:'10';
  document.querySelector('#imsak-offset-wrap').hidden=!preferences.showImsak;
  clockToggle.checked=!!preferences.clock24;
  for(const input of document.querySelectorAll('[data-adjust]'))input.value=preferences.offsets?.[input.dataset.adjust]||'0';
  return true;
}
const placeLabel=place=>[place.name,place.region,place.country].filter(Boolean).join(', ');
function displaySuggestions(items,query){
  searchResults=items;resultsFor=query;
  if(!items.length)return showSuggestions([suggestionMessage(t('no_city'))]);
  showSuggestions(items.map((place,index)=>{
    const button=document.createElement('button');button.type='button';button.className='city-option';button.setAttribute('role','option');
    const name=document.createElement('strong');name.textContent=place.name;
    const region=document.createElement('span');region.textContent=[place.region,place.country].filter(Boolean).join(', ');
    button.append(name,region);
    button.addEventListener('click',()=>selectPlace({...place,label:placeLabel(place)}));
    button.addEventListener('keydown',event=>{if(event.key==='ArrowDown'){event.preventDefault();suggestions.querySelectorAll('button')[Math.min(index+1,items.length-1)]?.focus()}if(event.key==='ArrowUp'){event.preventDefault();if(index===0)citySearch.focus();else suggestions.querySelectorAll('button')[index-1]?.focus()}});
    return button;
  }));
}
async function selectPlace(place){
  const zone=place.zone||await NamazEngine.zoneAt(place.lat,place.lon);if(zone)timeZoneInput.value=zone;
  selectedPlace=place;rememberPreferences();openSchedule();await calculateTimes();
}
citySearch.addEventListener('focus',()=>NamazEngine.prepareSearch(),{once:true});
citySearch.addEventListener('input',()=>{
  clearError();clearTimeout(searchTimer);const sequence=++searchSequence;const query=citySearch.value.trim();
  if(query.length<2)return hideSuggestions();
  // The current list stays up until the next one is ready. A slow first download (the city
  // index) says so, but only when there is no list to keep.
  searchTimer=setTimeout(async()=>{
    const slow=setTimeout(()=>{if(sequence===searchSequence&&suggestions.hidden)showSuggestions([suggestionMessage(t('loading_cities'))])},300);
    try{const data=await NamazEngine.searchCities(query);clearTimeout(slow);if(sequence!==searchSequence)return;displaySuggestions(data,query)}
    catch(error){clearTimeout(slow);if(sequence===searchSequence){hideSuggestions();showError(error.message)}}
  },90);
});
citySearch.addEventListener('keydown',async event=>{
  if(event.key==='ArrowDown'){event.preventDefault();suggestions.querySelector('button')?.focus()}
  if(event.key!=='Enter')return;
  event.preventDefault();
  // Enter picks the top result for what is typed now, not for the list still on screen.
  const query=citySearch.value.trim();if(query.length<2)return;
  let results=resultsFor===query?searchResults:null;
  if(!results){clearTimeout(searchTimer);const sequence=++searchSequence;try{results=await NamazEngine.searchCities(query)}catch(error){return showError(error.message)}if(sequence!==searchSequence)return;displaySuggestions(results,query)}
  if(results.length)selectPlace({...results[0],label:placeLabel(results[0])});
});
document.addEventListener('click',event=>{if(event.target!==citySearch&&!(event.target instanceof Element&&event.target.closest('#city-suggestions'))){searchSequence++;hideSuggestions()}});

// A location from the device or typed as coordinates is called after the nearest town, as
// the app does. The times still come from the exact coordinates.
async function nameCoordinates(lat,lon,fallback){
  try{const place=await NamazEngine.nearestPlace(lat,lon);return place?placeLabel(place):fallback}catch{return fallback}
}
document.querySelector('#locate').addEventListener('click',()=>{
  clearError();
  if(!navigator.geolocation)return showError(t('no_geolocation'));
  const button=document.querySelector('#locate');button.disabled=true;button.textContent=t('finding_location');
  navigator.geolocation.getCurrentPosition(async({coords})=>{
    const label=await nameCoordinates(coords.latitude,coords.longitude,t('my_location'));
    button.disabled=false;button.textContent=t('use_location');
    await selectPlace({lat:coords.latitude,lon:coords.longitude,label});
  },()=>{button.disabled=false;button.textContent=t('use_location');showError(t('geolocation_failed'))},{timeout:12000,maximumAge:300000});
});
async function applyCoordinates(){
  const latText=document.querySelector('#latitude').value.trim(),lonText=document.querySelector('#longitude').value.trim();
  if(!latText||!lonText)return showError(t('enter_both'));
  const lat=Number(latText),lon=Number(lonText);
  if(!Number.isFinite(lat)||lat < -90||lat > 90||!Number.isFinite(lon)||lon < -180||lon > 180)return showError(t('coords_range'));
  await selectPlace({lat,lon,label:await nameCoordinates(lat,lon,t('coordinates_label',{lat:lat.toFixed(4),lon:lon.toFixed(4)}))});
}
document.querySelector('#apply-coordinates').addEventListener('click',applyCoordinates);
document.querySelector('#import-coordinates').addEventListener('click',()=>{
  const values=document.querySelector('#paste-coordinates').value.match(/[+-]?\d+(?:\.\d+)?/g)||[];
  if(values.length<2)return showError(t('paste_two'));
  document.querySelector('#latitude').value=values[0];document.querySelector('#longitude').value=values[1];applyCoordinates();
});

// A city page's other city is on the home page's search.
document.querySelector('#change-city').addEventListener('click',()=>{if(pageCity)return location.assign(document.querySelector('.brand').getAttribute('href'));openLocation();citySearch.value='';citySearch.focus()});
methodSelect.addEventListener('change',()=>{document.querySelector('#custom-angles').hidden=methodSelect.value!=='CUSTOM'});
document.querySelector('#show-imsak').addEventListener('change',()=>{document.querySelector('#imsak-offset-wrap').hidden=!document.querySelector('#show-imsak').checked});
// Settings apply as they change; typed numbers wait for a pause, and an empty or out-of-range one waits for a fix.
let settingsTimer=null;
function settingsChanged(event){
  clearTimeout(settingsTimer);
  const inputs=[...document.querySelectorAll('.settings-details input')];
  if(inputs.some(input=>input.type==='number'&&(input.value===''||!input.checkValidity())))return;
  settingsTimer=setTimeout(()=>calculateTimes(),event.type==='input'?400:0);
}
const settingsPanel=document.querySelector('.settings-details');
settingsPanel.addEventListener('change',event=>{if(event.target!==timeZoneInput||timeZoneInput.value.trim())settingsChanged(event)});
settingsPanel.addEventListener('input',event=>{if(event.target instanceof HTMLInputElement&&event.target.type==='number')settingsChanged(event)});
for(const button of document.querySelectorAll('[data-print]'))button.addEventListener('click',async()=>{
  if(!selectedPlace)return;
  const label=button.querySelector('strong'),text=label.textContent;
  button.disabled=true;label.textContent=t('preparing');
  try{
    await printTools();
    const zone=timeZoneInput.value.trim();
    // A city page's Ramadan button prints that Hijri month's days, from its first day.
    const ramadan=button.dataset.print==='ramadan';
    await NamazPrint.print(ramadan?'hijri-days':button.dataset.print,{place:selectedPlace,zone,settings:computeSettings(),methodLabel:methodLabel(),h24:clockToggle.checked,
      date:ramadan?button.dataset.date:document.querySelector('#hijri-date').dataset.civilDate||localDateInZone(zone),link:shareLink(),siteUrl});
  }catch(error){tableMessage.hidden=false;tableMessage.textContent=error.message}
  finally{button.disabled=false;label.textContent=text}
});

// While the engine loads, show the page as it will look: city, date and method are known
// already, so only the times (and the Hijri date) wait, as quiet placeholders.
const placeholderRows=['FAJR','SUNRISE','DHUHR','ASR','SUNSET','MAGHRIB','ISHA','MIDNIGHT'];
function showPending(zone){
  const [placeName,...placeRest]=selectedPlace.label.split(', ');
  document.querySelector('#selected-location').textContent=placeName;
  document.querySelector('#selected-region').textContent=placeRest.join(', ');
  const [year,month,day]=localDateInZone(zone).split('-').map(Number);
  document.querySelector('#gregorian-date').textContent=NamazI18n.dateFormat({weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(new Date(Date.UTC(year,month-1,day,12)));
  document.querySelector('#method-line').textContent=`${methodLabel()} · ${t('zone_time',{zone:zone.replace(/_/g,' ')})}`;
  if(howItWorks){
    const dot=document.createElement('span');dot.className='dot';dot.textContent=' · ';
    document.querySelector('#method-line').append(dot,howItWorks.toggle);howItWorks.update();
  }
  tableMessage.hidden=true;
  scheduleScreen.classList.add('is-loading');scheduleScreen.setAttribute('aria-busy','true');
  const body=document.querySelector('#prayer-rows');
  if(!body.children.length)body.innerHTML=placeholderRows.map(id=>`<tr class="pending${['SUNRISE','SUNSET'].includes(id)?' marker':''}"><th scope="row">${prayerName(id)}</th><td><span class="placeholder" aria-hidden="true"></span></td></tr>`).join('');
}
function endPending(){scheduleScreen.classList.remove('is-loading');scheduleScreen.removeAttribute('aria-busy')}
function labelPrintChoices(payload){
  const civil=date=>new Date(`${date}T12:00:00Z`),first=civil(payload.date),last=new Date(first.getTime()+6*864e5);
  const span=NamazI18n.dateFormat({day:'numeric',month:'short'});
  document.querySelector('#print-week-span').textContent=span.formatRange?span.formatRange(first,last):`${span.format(first)} – ${span.format(last)}`;
  document.querySelector('#print-month-span').textContent=NamazI18n.dateFormat({month:'long',year:'numeric'}).format(first);
  document.querySelector('#print-hijri-span').textContent=`${NamazI18n.hijriMonth(payload.hijri.month)} ${payload.hijri.year}`;
}
function computeSettings(){
  const value=id=>document.querySelector('#'+id).value;
  return {method:methodSelect.value,fajrAngle:value('fajr-angle'),ishaAngle:value('isha-angle'),maghribAngle:value('maghrib-angle'),
    highLat:value('high-lat'),showImsak:document.querySelector('#show-imsak').checked,imsakOffset:value('imsak-offset'),
    offsets:Object.fromEntries([...document.querySelectorAll('[data-adjust]')].map(input=>[input.dataset.adjust,input.value]))};
}
// "in 1 hr 12 min" to the next prayer, in the page's language; whole minutes, rounded up.
function countdown(ms){
  const total=Math.max(1,Math.ceil(ms/60000)),h=Math.floor(total/60),m=total%60;
  // Arabic, Hindi, Turkish and Azerbaijani abbreviate hours and minutes too far (1 س, 1 घं॰), so they get whole words.
  const lang=NamazI18n.lang,display=['ar','hi','tr','az'].includes(lang)?'long':'short';
  const unit=u=>new Intl.NumberFormat(NamazI18n.locale,{style:'unit',unit:u,unitDisplay:display});
  const parts=[h?unit('hour').format(h):'',m?unit('minute').format(m):''].filter(Boolean);
  return t('next_in',{time:parts.join(lang==='ar'?' و':lang==='fa'?' و ':' ')});
}
// The rows, in the clock the visitor chose; the 24-hour switch redraws them without recalculating.
function showTimes(payload){
  shownTimes=payload;
  const clock=NamazEngine.clock(payload.zone,clockToggle.checked);
  const prayers=['FAJR','DHUHR','ASR','MAGHRIB','ISHA','MIDNIGHT'],now=Date.now();
  const nextId=payload.rows.find(row=>prayers.includes(row.id)&&row.time.getTime()>now)?.id;
  document.querySelector('#prayer-rows').innerHTML=payload.rows.map(row=>{
    const cls=[['SUNRISE','SUNSET','IMSAK'].includes(row.id)?'marker':'',row.id===nextId?'next':''].filter(Boolean).join(' ');
    const shown=clock(row.time);
    return `<tr${cls?` class="${cls}"`:''}><th scope="row">${prayerName(row.id)}${row.id===nextId?`<span class="next-tag">${countdown(row.time.getTime()-now)}</span>`:''}</th><td>${shown.time}${shown.period?`<span class="period">${shown.period}</span>`:''}</td></tr>`;
  }).join('');
}
// The next prayer moves on as time passes: checked each 30 seconds and when the tab comes back.
// A new day in the timetable's zone recalculates the whole table.
function refreshNext(){
  if(!shownTimes||scheduleScreen.hidden||document.hidden||scheduleScreen.classList.contains('is-loading'))return;
  if(localDateInZone(shownTimes.zone)!==shownTimes.date)return calculateTimes();
  showTimes(shownTimes);
}
setInterval(refreshNext,30000);
document.addEventListener('visibilitychange',refreshNext);
clockToggle.addEventListener('change',()=>{rememberPreferences();if(shownTimes)showTimes(shownTimes);showRamadan()});
// A city page's Ramadan table (build-pages.js writes it with the Qom method) in the visitor's
// own settings and clock, with an Imsak column when they have Imsak on.
function showRamadan(){
  const table=document.querySelector('#ramadan-table');
  if(!table||!onPageCity()||!window.NamazKotlin)return;
  const zone=timeZoneInput.value.trim(),settings=computeSettings(),clock=NamazEngine.clock(zone,clockToggle.checked);
  const cell=time=>{const shown=clock(time);return `${shown.time}${shown.period?`<span class="period">${shown.period}</span>`:''}`};
  try{
    for(const row of table.querySelectorAll('tbody tr')){
      const result=NamazEngine.computeOn(selectedPlace.lat,selectedPlace.lon,zone,settings,row.dataset.date),at=id=>result.rows.find(r=>r.id===id)?.time;
      row.querySelector('.imsak').innerHTML=settings.showImsak?cell(at('IMSAK')):'';
      row.querySelector('.fajr').innerHTML=cell(at('FAJR'));row.querySelector('.maghrib').innerHTML=cell(at('MAGHRIB'));
    }
    for(const el of table.querySelectorAll('.imsak'))el.hidden=!settings.showImsak;
    document.querySelector('#ramadan-method').textContent=methodLabel();
  }catch{}
}
async function calculateTimes(){
  if(!selectedPlace)return;
  const zone=timeZoneInput.value.trim();
  try{new Intl.DateTimeFormat(undefined,{timeZone:zone}).format(new Date())}catch{return showError(t('bad_zone'))}
  rememberPreferences();
  showPending(zone);
  try{
    await NamazEngine.ready();
    const result=NamazEngine.compute(selectedPlace.lat,selectedPlace.lon,zone,computeSettings());
    const payload={date:result.date,zone,hijri:result.hijri,rows:result.rows,approximated:result.approximated,maghribApproximated:result.maghribApproximated};
    showTimes(payload);
    const [year,month,day]=payload.date.split('-').map(Number);
    document.querySelector('#gregorian-date').textContent=NamazI18n.dateFormat({weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(new Date(Date.UTC(year,month-1,day,12)));
    document.querySelector('#hijri-date').textContent=hijriLabel(payload.hijri);
    document.querySelector('#hijri-date').dataset.civilDate=payload.date;
    endPending();
    labelPrintChoices(payload);
    const note=document.querySelector('#approximation-note');note.hidden=!payload.approximated;note.textContent=payload.maghribApproximated?t('approx_maghrib'):t('approx_angle');
    whenIdle(showRamadan);
  }catch(error){endPending();document.querySelector('#prayer-rows').querySelectorAll('tr.pending').forEach(row=>row.remove());tableMessage.hidden=false;tableMessage.textContent=error.message}
}

// A shared or scanned link (?lat=&lon=&city=&zone=) opens that city's timetable.
function placeFromLink(){
  try{const q=new URLSearchParams(location.search),lat=Number(q.get('lat')),lon=Number(q.get('lon'));
    if(!q.has('lat')||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return null;
    return {lat,lon,label:(q.get('city')||t('coordinates_label',{lat:lat.toFixed(4),lon:lon.toFixed(4)})).slice(0,120),zone:q.get('zone')||null,method:q.get('method')}}catch{return null}
}
const linked=placeFromLink();
let saved=null;try{saved=JSON.parse(localStorage.getItem('namaz-site-page')||'null')}catch{}
var savedPlace=saved?.place||null;
if(linked){if(saved)restorePreferences(saved);if(['QUM','TEHRAN'].includes(linked.method))methodSelect.value=linked.method;document.querySelector('#custom-angles').hidden=methodSelect.value!=='CUSTOM';let zoneOk=false;try{if(linked.zone){new Intl.DateTimeFormat(undefined,{timeZone:linked.zone});zoneOk=true}}catch{}selectPlace({lat:linked.lat,lon:linked.lon,label:linked.label,zone:zoneOk?linked.zone:null});history.replaceState(null,'',location.pathname)}
else if(pageCity){if(saved)restorePreferences(saved);const method=new URLSearchParams(location.search).get('method');if(method==='QUM'||method==='TEHRAN')methodSelect.value=method;document.querySelector('#custom-angles').hidden=methodSelect.value!=='CUSTOM';selectPlace({...pageCity});if(location.search)history.replaceState(null,'',location.pathname)}
else{restorePreferences(saved);openLocation();nameSavedLocation()}
// A city saved before locations were named ("My location") gets its town's name.
function nameSavedLocation(){
  const place=selectedPlace;
  const coordinatePrefixes=NamazI18n.allOf('coordinates_label').map(s=>s.split('{')[0]);
  if(!place||!(NamazI18n.allOf('my_location').includes(place.label)||coordinatePrefixes.some(prefix=>place.label.startsWith(prefix))))return;
  nameCoordinates(place.lat,place.lon,null).then(label=>{
    if(!label||selectedPlace!==place)return;
    selectedPlace={...place,label};rememberPreferences();showSavedCity();
    if(!scheduleScreen.hidden){const [name,...rest]=label.split(', ');document.querySelector('#selected-location').textContent=name;document.querySelector('#selected-region').textContent=rest.join(', ')}
  });
}
document.querySelector('#saved-city').addEventListener('click',()=>{openSchedule();calculateTimes()});

