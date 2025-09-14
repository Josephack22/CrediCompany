const base = '';

async function postJSON(url, data) {
  const r = await fetch(url, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify(data),
  });
  if(!r.ok) throw new Error(await r.text());
  return r.json();
}

document.getElementById('frmRegistro').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const payload = Object.fromEntries(fd.entries());
  payload.monto = Number(payload.monto);
  payload.plazo = Number(payload.plazo);
  try{
    const res = await postJSON('/api/registro/solicitudes', payload);
    document.getElementById('outRegistro').textContent = JSON.stringify(res,null,2);
  }catch(err){ alert(err.message); }
});

document.getElementById('btnMercados').addEventListener('click', async ()=>{
  const id = document.getElementById('cryptoId').value || 'bitcoin';
  const fiat = document.getElementById('fiat').value || 'usd';
  try{
    const r = await fetch(`/api/mercados/precio?ids=${encodeURIComponent(id)}&vs=${encodeURIComponent(fiat)}`);
    const data = await r.json();
    document.getElementById('outMercados').textContent = JSON.stringify(data,null,2);
  }catch(err){ alert(err.message); }
});

document.getElementById('btnSimular').addEventListener('click', async ()=>{
  const monto = Number(document.getElementById('montoCred').value);
  const plazo = Number(document.getElementById('plazoCred').value);
  try{
    const res = await postJSON('/api/creditos/simular',{monto, plazo});
    document.getElementById('outCredito').textContent = JSON.stringify(res,null,2);
  }catch(err){ alert(err.message); }
});
