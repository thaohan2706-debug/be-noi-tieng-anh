{
// Read a function button's label aloud when it is tapped: Vietnamese labels in Vietnamese, English labels in English.
// Lesson, answer and talking buttons are left out (they speak for themselves, or reading them would give the answer away).
const SEL='.tabbar button,#pick .kids button,.grades button,.vietbtn,.vtabs button,.rsub button,.mlang button,.mlim button,#back,#vBack,#mBack,#fBack,#funBtn,#callBtn,#camOn,#setBtn,#verChip,.fbar button';
const VIR=/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const on=()=>{try{return localStorage.getItem('kidsEnReadBtn')!=='0'}catch(e){return true}};
function label(b){
  if(b.id=='verChip')return 'Phiên bản '+b.textContent.replace(/\D/g,'');
  let t=b.getAttribute('aria-label')&&!b.textContent.trim().replace(/[^\p{L}\p{N}]/gu,'')?b.getAttribute('aria-label'):'';
  if(!t){const parts=[];if(b.querySelector('b'))b.querySelectorAll('b,small').forEach(x=>parts.push(x.textContent));if(!parts.length){let own='';b.childNodes.forEach(n=>{if(n.nodeType==3)own+=n.textContent});if(own.trim())parts.push(own)}
    t=parts.length?parts.join(', '):b.textContent}
  if(b.id=='setBtn')t='Dành cho bố mẹ';
  return t.replace(/(\d+)\s*-\s*(\d+)/g,'$1 đến $2').replace(/\([^)]*\)/g,' ').replace(/[^\p{L}\p{N}\s,.!?:'’]/gu,' ').replace(/\s+/g,' ').replace(/^[\s,]+|[\s,]+$/g,'').replace(/(,\s*)+/g,', ')}
function read(t){if(!t||!window.VI||!VI.label)return;
  // "Học tiếp: About me" is read in two parts, Vietnamese then English
  VI.label(t.split(/:\s*/).filter(Boolean).map(x=>[x,VIR.test(x)?'vi':'en']))}
document.addEventListener('click',e=>{if(!e.isTrusted||!on())return;const b=e.target.closest&&e.target.closest(SEL);if(!b||b.disabled)return;
  read(label(b))},true);
document.addEventListener('DOMContentLoaded',()=>{const c=document.getElementById('readBtn');if(!c)return;c.checked=on();
  c.onchange=()=>{try{localStorage.setItem('kidsEnReadBtn',c.checked?'1':'0')}catch(e){}}});
}
