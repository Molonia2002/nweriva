const APP_ORIGIN='https://portal.suntechglobal.co.ke';
let currentSnapshot=null;
const $=selector=>document.querySelector(selector);
function inspectPage(){
 const clean=(value,max=140)=>String(value||'').replace(/\s+/g,' ').trim().slice(0,max);
 const visible=element=>{const style=getComputedStyle(element),rect=element.getBoundingClientRect();return style.display!=='none'&&style.visibility!=='hidden'&&rect.width>0&&rect.height>0;};
 const name=element=>{
  const ids=element.getAttribute('aria-labelledby');
  if(ids){const labels=ids.split(/\s+/).map(id=>document.getElementById(id)?.innerText||'').join(' ');if(clean(labels))return clean(labels);}
  if(element.getAttribute('aria-label'))return clean(element.getAttribute('aria-label'));
  if(element.labels?.length)return clean([...element.labels].map(label=>label.innerText).join(' '));
  return clean(element.getAttribute('title')||element.getAttribute('placeholder')||element.innerText||(element.type==='button'?element.value:''));
 };
 const safeUrl=value=>{try{const url=new URL(value);return url.origin+url.pathname;}catch{return '';}};
 const controls=[...document.querySelectorAll('input,select,textarea,button,[role="button"],[role="checkbox"],[role="radio"]')]
  .filter(el=>visible(el)&&!el.disabled&&!['password','file','hidden'].includes((el.type||'').toLowerCase())).slice(0,40)
  .map(el=>({type:clean(el.type||el.getAttribute('role')||el.tagName.toLowerCase(),40),label:name(el),required:Boolean(el.required||el.getAttribute('aria-required')==='true'),disabled:Boolean(el.disabled),describedBy:clean(el.getAttribute('aria-describedby'),100)}));
 const links=[...document.querySelectorAll('a[href]')].filter(visible).slice(0,20).map(a=>({text:clean(a.innerText||a.getAttribute('aria-label')),href:safeUrl(a.href)})).filter(item=>item.text);
 return {title:clean(document.title,180),url:safeUrl(location.href),headings:[...document.querySelectorAll('h1,h2,h3,h4')].filter(visible).slice(0,20).map(h=>({level:Number(h.tagName.slice(1)),text:clean(h.innerText,180)})).filter(h=>h.text),controls,links};
}
$('#inspect').addEventListener('click',async()=>{
 $('#inspect').disabled=true;$('#status').textContent='Inspecting the active tab…';$('#explanation').hidden=true;
 try{
  const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
  if(!tab?.id||!/^https?:/i.test(tab.url||''))throw new Error('Open a regular webpage before inspecting it. Browser internal pages cannot be inspected.');
  const results=await chrome.scripting.executeScript({target:{tabId:tab.id},func:inspectPage});
  currentSnapshot=results?.[0]?.result;
  if(!currentSnapshot)throw new Error('No page structure was returned.');
  $('#snapshot').textContent=JSON.stringify(currentSnapshot,null,2);$('#preview').hidden=false;
  const missing=currentSnapshot.controls.filter(c=>!c.label).length;
  $('#status').textContent=currentSnapshot.controls.length+' controls and '+currentSnapshot.headings.length+' headings found'+(missing?'; '+missing+' controls appear unlabeled':'')+'.';
 }catch(error){$('#status').textContent=error.message||'Could not inspect this page.';}
 finally{$('#inspect').disabled=false;}
});
$('#explain').addEventListener('click',async()=>{
 if(!currentSnapshot)return;
 $('#explain').disabled=true;$('#explanation').hidden=false;$('#explanation').textContent='Sending the selected page structure to Nweriva…';
 try{
  const response=await fetch(APP_ORIGIN+'/api/page/understand',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:currentSnapshot})});
  const data=await response.json();if(!response.ok)throw new Error(data.error||'Nweriva could not explain this page.');
  $('#explanation').textContent=data.summary;$('#status').textContent=data.mode==='ai'?'Explanation generated with the configured AI provider.':'Explanation generated in demonstration mode.';
 }catch(error){$('#explanation').textContent=error.message;$('#status').textContent='The explanation request did not complete.';}
 finally{$('#explain').disabled=false;}
});
$('#copy').addEventListener('click',async()=>{if(!currentSnapshot)return;try{await navigator.clipboard.writeText(JSON.stringify(currentSnapshot,null,2));$('#status').textContent='Page summary copied to the clipboard.';}catch{$('#status').textContent='Clipboard unavailable. Select the preview text and copy it manually.';}});
