const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('#navigation');toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}));
const listenButton=document.querySelector('#listen-nianfo');
const repeatButton=document.querySelector('#repeat-nianfo');
const listenStatus=document.querySelector('#listen-status');
function speakNianfo(times){
  if(!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)){
    if(listenStatus) listenStatus.textContent='Speech playback is not supported by this browser. You can read the phrase aloud: 南無阿彌陀佛.';
    return;
  }
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance('南無阿彌陀佛'.repeat(times));
  utterance.lang='zh-CN';
  utterance.rate=0.78;
  utterance.pitch=1;
  utterance.onstart=()=>{if(listenStatus)listenStatus.textContent=times===1?'Playing a Mandarin pronunciation…':'Playing the name three times…';};
  utterance.onend=()=>{if(listenStatus)listenStatus.textContent='Finished. You may read the phrase slowly and repeat it at your own pace.';};
  utterance.onerror=()=>{if(listenStatus)listenStatus.textContent='Your device could not play speech. You can still read the phrase above.';};
  window.speechSynthesis.speak(utterance);
}
listenButton?.addEventListener('click',()=>speakNianfo(1));
repeatButton?.addEventListener('click',()=>speakNianfo(3));
