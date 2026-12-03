// Solid design preview: tabs, bottom-bar sections, collapsibles, info dots. Client-side only, synthetic data.
function $(s, r) { return (r || document).querySelector(s); }
function $all(s, r) { return Array.from((r || document).querySelectorAll(s)); }
// font: stored choice, default Plex
if (localStorage.getItem('solid-font') === 'noto') document.body.classList.add('font-noto');
function switchFont() {
  document.body.classList.toggle('font-noto');
  localStorage.setItem('solid-font', document.body.classList.contains('font-noto') ? 'noto' : 'plex');
  $all('.fontname').forEach(e => e.textContent = document.body.classList.contains('font-noto') ? 'نوتو سانس عربي' : 'آي بي إم بلكس عربي');
}
// bottom bar sections
function go(id, btn) {
  $all('.sect').forEach(s => s.classList.remove('on'));
  $('#' + id).classList.add('on');
  $all('.bb').forEach(b => b.classList.remove('on'));
  if (btn) btn.classList.add('on');
  window.scrollTo(0, 0);
}
// tab strips (inside home)
function tab(id, btn) {
  const p = btn.closest('.tabbox');
  $all('.tabpane', p).forEach(s => s.classList.remove('on'));
  $('#' + id).classList.add('on');
  $all('.tabs button', p).forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
}
// info dots
function info(btn) {
  const box = btn.parentElement.querySelector('.iinfo') || btn.closest('.card, .qa, .sum, .row')?.querySelector('.iinfo');
  if (!box) return;
  const was = box.classList.contains('show');
  $all('.iinfo.show').forEach(x => x.classList.remove('show'));
  $all('.idot.on').forEach(x => x.classList.remove('on'));
  if (!was) { box.classList.add('show'); btn.classList.add('on'); }
}
// notifications panel (top bell)
function bell() { $('#notif').classList.toggle('on'); }
function tgl(el) { el.classList.toggle('on'); }
function person(id) {
  $all('.pview').forEach(function (s) { s.classList.remove('on'); });
  $('#plist').classList.remove('on');
  $('#' + id).classList.add('on');
  window.scrollTo(0, 0);
}
function plist() {
  $all('.pview').forEach(function (s) { s.classList.remove('on'); });
  $('#plist').classList.add('on');
}
function fstep(id) {
  $all('.pview').forEach(function (s) { s.classList.remove('on'); });
  $('#' + id).classList.add('on');
  window.scrollTo(0, 0);
}
// round 3: theme (dark default), info-dots switch, global search, settings
if (localStorage.getItem('solid-theme') === 'light') document.body.setAttribute('data-theme', 'light');
function theme(t) {
  if (t === 'light') document.body.setAttribute('data-theme', 'light'); else document.body.removeAttribute('data-theme');
  localStorage.setItem('solid-theme', t);
  $all('.themetgl').forEach(e => e.classList.toggle('on', t === 'light'));
}
if (localStorage.getItem('solid-info') === '1') document.body.classList.add('show-info');
function infotgl(el) {
  document.body.classList.toggle('show-info');
  localStorage.setItem('solid-info', document.body.classList.contains('show-info') ? '1' : '0');
  if (el) el.classList.toggle('on', document.body.classList.contains('show-info'));
}
function srch(q) {
  q = q.trim();
  $all('.row, details.grp').forEach(function (r) {
    if (!q) { r.classList.remove('sr-hide'); return; }
    r.classList.toggle('sr-hide', r.textContent.indexOf(q) === -1);
  });
}
document.addEventListener('DOMContentLoaded', function () {
  $all('.themetgl').forEach(e => e.classList.toggle('on', localStorage.getItem('solid-theme') === 'light'));
  $all('.infotgl').forEach(e => e.classList.toggle('on', localStorage.getItem('solid-info') === '1'));
});
