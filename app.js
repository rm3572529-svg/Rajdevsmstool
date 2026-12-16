const $ = s => document.querySelector(s);

let count = 10;
let mode = 'sms';

function chipGroup(sel, onPick) {
  document.querySelectorAll(sel + ' .chip').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll(sel + ' .chip').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      onPick(b.dataset.v);
    });
  });
}

chipGroup('#counts', v => { count = Number(v); });
chipGroup('#modes', v => { mode = v; });

$('#openTerms').addEventListener('click', e => { e.preventDefault(); $('#terms').classList.add('show'); });
$('#closeTerms').addEventListener('click', () => $('#terms').classList.remove('show'));
$('#accept').addEventListener('click', () => { $('#agree').checked = true; $('#terms').classList.remove('show'); });
$('#terms').addEventListener('click', e => { if (e.target.id === 'terms') $('#terms').classList.remove('show'); });

function line(text, cls) {
  const p = document.createElement('div');
  if (cls) p.className = cls;
  p.textContent = text;
  $('#log').appendChild(p);
  $('#log').scrollTop = $('#log').scrollHeight;
}

function stamp() {
  return new Date().toISOString().slice(11, 19);
}

$('#go').addEventListener('click', async () => {
  const phone = $('#phone').value.trim();
  const agree = $('#agree').checked;
  const err = $('#err');
  err.textContent = '';

  if (!agree) { err.textContent = 'accept the terms first.'; return; }
  if (phone.replace(/\D/g, '').length < 10) { err.textContent = 'need at least 10 digits.'; return; }

  const btn = $('#go');
  btn.disabled = true;
  $('#stat').textContent = 'running';
  $('#log').innerHTML = '';
  line(`[${stamp()}] dispatch -> ${phone}  size=${count}  vector=${mode}`);

  try {
    const r = await fetch('/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone, count, mode, agree })
    });
    const data = await r.json();

    if (!data.ok) {
      line(`[${stamp()}] FAIL ${data.error}`, 'bad');
      err.textContent = data.error;
      $('#stat').textContent = 'error';
      return;
    }

    if (data.free) {
      line(`[${stamp()}] free mode — public endpoints only, expect misses`, 'dim');
    }
    line(`[${stamp()}] target=${data.target}${data.owner ? ' (operator — doubled)' : ''}`);

    data.log.forEach(h => {
      line(
        h.ok
          ? `  ${h.provider.padEnd(14)} 200  delivered`
          : `  ${h.provider.padEnd(14)} ${String(h.status || 'ERR').padEnd(4)} ${h.error || 'blocked'}`,
        h.ok ? 'ok' : 'bad'
      );
    });

    line('');
    line(`[${stamp()}] done — ${data.sent}/${data.attempted} accepted`, data.sent ? 'ok' : 'bad');
    $('#stat').textContent = `${data.sent}/${data.attempted}`;
  } catch (e) {
    line(`[${stamp()}] network error`, 'bad');
    $('#stat').textContent = 'error';
  } finally {
    btn.disabled = false;
  }
});