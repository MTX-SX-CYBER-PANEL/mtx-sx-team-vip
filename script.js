
function showMessage(msg,type){
  const el = document.getElementById('message');
  if(!el) return;
  el.innerHTML = `<p class="${type==='error'?'error':'success'}">${msg}</p>`;
}
console.log('MTX SX TEAM VIP scripts loaded');
