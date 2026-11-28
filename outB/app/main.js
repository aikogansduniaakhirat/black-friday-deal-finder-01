// SPDX-License-Identifier: MIT
import { deals } from './data.js';
import { illustration } from './art.js';

const $ = (selector) => document.querySelector(selector);
const money = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: 2 }).format(value);
const discount = (d) => Math.round((d.usual - d.price) / d.usual * 100);
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
let saved = new Set();
try { const stored = JSON.parse(localStorage.getItem('receipt-saved-v1') || '[]'); if (Array.isArray(stored)) saved = new Set(stored.filter(id => deals.some(d => d.id === id))); } catch { /* Storage may be disabled; saving still works for this session. */ }
const state = { category: 'All finds', store: 'All stores', query: '', min: 0, under100: false, cautions: false, sort: 'curated', savedOnly: false };
const categories = ['All finds', ...new Set(deals.map(d => d.category))];
const stores = ['All stores', ...new Set(deals.map(d => d.store))];
let toastTimer;
function notify(message) {
 $('#toast').textContent = message;
 $('#toast').classList.add('visible');
 clearTimeout(toastTimer);
 toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 2200);
}
function toggleSaved(id, { restoreFocus = true } = {}) {
 const deal = deals.find(d => d.id === id);
 const wasSaved = saved.has(id);
 wasSaved ? saved.delete(id) : saved.add(id);
 try { localStorage.setItem('receipt-saved-v1', JSON.stringify([...saved].sort())); } catch { notify('Saved for this session. Browser storage is unavailable.'); }
 render();
 if (restoreFocus) document.querySelector(`[data-save="${id}"]`)?.focus({ preventScroll: true });
 notify(`${wasSaved ? 'Removed from' : 'Saved to'} your finds · ${deal?.name ?? 'deal'}`);
}
function matchingDeals() {
 const words = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const list = deals.filter(d =>
  (state.category === 'All finds' || d.category === state.category) &&
  (state.store === 'All stores' || d.store === state.store) &&
  discount(d) >= state.min && (!state.under100 || d.price < 100) &&
  (!state.cautions || d.verdict === 'compare') && (!state.savedOnly || saved.has(d.id)) &&
  words.every(word => `${d.name} ${d.store} ${d.category} ${d.note}`.toLowerCase().includes(word))
 );
 const compare = {
  'price-low': (a,b) => a.price-b.price,
  'price-high': (a,b) => b.price-a.price,
  discount: (a,b) => discount(b)-discount(a),
  verdict: (a,b) => Number(b.verdict === 'compare')-Number(a.verdict === 'compare'),
  curated: () => 0,
 }[state.sort];
 return list.sort((a,b) => compare(a,b) || a.id.localeCompare(b.id));
}
const bookmark = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4Z"/></svg>`;
function card(d) {
 const isSaved = saved.has(d.id);
 return `<article class="deal-card" data-id="${d.id}" data-price="${d.price}" data-discount="${discount(d)}">
  <div class="art-panel art-${d.art}"><span class="discount-badge">−${discount(d)}%</span>${illustration(d.art)}<button class="save-button ${isSaved ? 'is-saved' : ''}" data-save="${d.id}" aria-label="${isSaved ? 'Unsave' : 'Save'} ${escapeHTML(d.name)}" aria-pressed="${isSaved}">${bookmark}</button></div>
  <div class="card-content"><div class="store-line"><span class="store-dot store-${d.store.replace(/\s/g,'').toLowerCase()}"></span>${escapeHTML(d.store)}<span class="currency">USD</span></div>
  <h3><button data-receipt="${d.id}">${escapeHTML(d.name)}</button></h3>
  <div class="price-line"><strong>${money(d.price)}</strong><span><span class="sr-only">Source listed price </span><s>${money(d.usual)}</s></span><em>Save ${money(d.usual-d.price)}</em></div>
  <div class="verdict ${d.verdict}"><span aria-hidden="true">${d.verdict === 'compare' ? '◷' : '✓'}</span> ${d.verdict === 'compare' ? 'Pause & compare' : 'Listed-price cut'}<button data-receipt="${d.id}" aria-label="Price evidence for ${escapeHTML(d.name)}">ⓘ</button></div>
  <div class="evidence-line">TechRadar <span>·</span> 27 Nov, 06:21 UTC</div>
  <div class="card-bottom"><button data-receipt="${d.id}">View receipt</button><a href="${escapeHTML(d.url)}" target="_blank" rel="noopener noreferrer" aria-label="Shop ${escapeHTML(d.name)} at ${escapeHTML(d.store)} (opens a new tab)">Shop deal <span aria-hidden="true">↗</span></a></div>
  </div></article>`;
}
function render() {
 $('#categories').innerHTML = categories.map((name,i) => `<button class="category ${state.category === name ? 'selected' : ''}" data-category="${escapeHTML(name)}" aria-pressed="${state.category === name}">${i === 0 ? '<span aria-hidden="true">✳</span> ' : ''}${name}${i === 0 ? ' <small>24</small>' : ''}</button>`).join('');
 $('#stores').innerHTML = stores.map(name => `<label class="store-option"><input type="radio" name="store" value="${name}" ${state.store === name ? 'checked' : ''}><span>${name}</span><small>${name === 'All stores' ? deals.length : deals.filter(d => d.store === name).length}</small></label>`).join('');
 const list = matchingDeals();
 $('#grid').innerHTML = list.map(card).join('');
 $('#result-count').textContent = `${list.length} of ${deals.length} finds`;
 $('#results-title').textContent = state.savedOnly ? 'Your saved finds' : 'The good finds';
 $('#empty').hidden = list.length > 0;
 const noSavedFinds = state.savedOnly && saved.size === 0;
 $('#empty h3').textContent = noSavedFinds ? 'No saved finds yet.' : state.savedOnly ? 'No saved finds match these filters.' : 'No receipts for that one.';
 $('#empty-message').textContent = noSavedFinds ? 'Your shortlist is empty. Discover the deals and bookmark a find to save it here.' : state.savedOnly ? 'Your bookmarks are still saved. Clear search and filters to see them.' : 'Try a broader search or give your filters a little breathing room.';
 $('#empty-reset').textContent = noSavedFinds ? 'Discover the deals' : 'Clear search & filters';
 $('#saved-count').textContent = saved.size;
 $('#saved').classList.toggle('active', state.savedOnly);
 $('#discover').classList.toggle('active', !state.savedOnly);
 const chips = [];
 if (state.query) chips.push(['query', `“${state.query}”`]);
 if (state.category !== 'All finds') chips.push(['category', state.category]);
 if (state.store !== 'All stores') chips.push(['store', state.store]);
 if (state.min) chips.push(['min', `${state.min}%+ off`]);
 if (state.under100) chips.push(['under100','Under $100']);
 if (state.cautions) chips.push(['cautions','Price-history cautions']);
 $('#active-filters').innerHTML = chips.map(([key,text]) => `<button data-remove="${key}" aria-label="Remove filter ${escapeHTML(text)}">${escapeHTML(text)} <span aria-hidden="true">×</span></button>`).join('');
 $('#discount-value').textContent = state.min ? `${state.min}% or more` : 'Any discount';
}
function reset() {
 Object.assign(state, {category:'All finds',store:'All stores',query:'',min:0,under100:false,cautions:false});
 $('#search').value = ''; $('#discount').value = '0'; $('#under100').checked = false; $('#cautions').checked = false;
 render();
}
function openDialog(html) {
 $('#dialog-content').innerHTML = html;
 $('#receipt-dialog').showModal();
 $('#close-dialog').focus();
}
function showReceipt(id) {
 const d = deals.find(d => d.id === id);
 openDialog(`<div class="dialog-eyebrow">RECEIPT / ${d.id.toUpperCase()} <span>PUBLICATION CHECK</span></div><h2 id="dialog-title">${escapeHTML(d.name)}</h2><p class="dialog-intro">${d.note}</p><div class="receipt-total"><span>At ${d.store} · USD</span><strong>${money(d.price)}</strong></div><dl><div><dt>Source’s listed “was” price</dt><dd>${money(d.usual)}</dd></div><div><dt>Reduction vs. listed price</dt><dd>${money(d.usual-d.price)} · ${discount(d)}%</dd></div><div><dt>Source read (UTC)</dt><dd>27 Nov 2026 · 06:21:53</dd></div><div><dt>Evidence confidence</dt><dd>Publication-reported</dd></div></dl><div class="receipt-verdict ${d.verdict}"><strong>${d.verdict === 'compare' ? '◷ Pause & compare' : '✓ A listed-price cut, not a lowest-price claim'}</strong><p>${d.reason}</p></div><p class="honesty">${d.confidence} “Was” is a comparison price in the source, not a verified usual selling price. Taxes, shipping, availability, memberships and ongoing costs may vary. Illustrations are schematic, not product photos.</p><a class="source-link" href="${d.source}" target="_blank" rel="noopener noreferrer">Read the TechRadar price source ↗</a><div class="dialog-actions"><button data-save="${d.id}" class="secondary-button">${saved.has(d.id) ? 'Remove from saved' : 'Save this find'}</button><a class="primary-button" href="${escapeHTML(d.url)}" target="_blank" rel="noopener noreferrer">Check at ${d.store} ↗</a></div>`);
}
function showPromise() {
 openDialog(`<div class="dialog-eyebrow">THE RECEIPT STANDARD</div><h2 id="dialog-title">A good deal should<br>come with a receipt.</h2><p class="dialog-intro">A quieter shortlist, not a reason to buy more.</p><ol class="promise-list"><li><strong>Prices we actually read.</strong><p>24 offers captured from TechRadar’s public Black Friday roundup on 27 November 2026 at 06:21:53 UTC. The source explicitly lists both prices and names the retailer. Source URLs are included with each offer; full article captures and verbatim excerpts remain local and are not redistributed.</p></li><li><strong>A comparison, not a promise.</strong><p>Every percentage is calculated against the source’s listed “was” price. We have no independent price-history record. No “record low” or “best ever” claims.</p></li><li><strong>Cautions stay visible.</strong><p>“Pause & compare” means the source mentions a cheaper earlier price. “Listed-price cut” means only that the source reports a reduction—not that we verified exceptional value.</p></li><li><strong>Offline, not live inventory.</strong><p>This is a dated source snapshot, not a live tracker. Check the exact variant, stock, shipping, taxes and any subscriptions at the store. No prices refresh in the background. All amounts are USD.</p></li></ol><p class="honesty">No retailer checkout was independently verified. No affiliate parameters were added. Receipt is an independent original project, not affiliated with TechRadar or the retailers.</p>`);
}
$('#search').addEventListener('input', e => {state.query=e.target.value;render();});
$('#categories').addEventListener('click', e => { const button=e.target.closest('[data-category]'); if(button){state.category=button.dataset.category;render();} });
$('#stores').addEventListener('change', e => {state.store=e.target.value;render();});
$('#discount').addEventListener('input', e => {state.min=Number(e.target.value);render();});
$('#under100').addEventListener('change',e=>{state.under100=e.target.checked;render();});
$('#cautions').addEventListener('change',e=>{state.cautions=e.target.checked;render();});
$('#sort').addEventListener('change', e=>{state.sort=e.target.value;render();});
$('#grid').addEventListener('click',e=>{const save=e.target.closest('[data-save]');const receipt=e.target.closest('[data-receipt]'); if(save)toggleSaved(save.dataset.save);else if(receipt)showReceipt(receipt.dataset.receipt);});
$('#dialog-content').addEventListener('click',e=>{const save=e.target.closest('[data-save]');if(save){toggleSaved(save.dataset.save, { restoreFocus: false });save.textContent=saved.has(save.dataset.save)?'Remove from saved':'Save this find';}});
$('#active-filters').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(!b)return;const key=b.dataset.remove;if(key==='query'){$('#search').value='';state.query='';}else if(key==='category')state.category='All finds';else if(key==='store')state.store='All stores';else if(key==='min'){state.min=0;$('#discount').value=0;}else{state[key]=false;$('#'+key).checked=false;}render();});
$('#reset').addEventListener('click', reset);
$('#empty-reset').addEventListener('click',()=>{if(state.savedOnly && saved.size === 0)state.savedOnly=false;reset();});
$('#saved').addEventListener('click',()=>{state.savedOnly=true;reset();});
$('#discover').addEventListener('click',()=>{state.savedOnly=false;reset();});
for(const id of ['method','learn','snapshot-info'])$('#'+id).addEventListener('click',showPromise);
$('#close-dialog').addEventListener('click',()=>$('#receipt-dialog').close());
$('#receipt-dialog').addEventListener('click',e=>{if(e.target===$('#receipt-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
$('#toggle-filters').addEventListener('click',()=>{const open=$('#toggle-filters').getAttribute('aria-expanded')!=='true';$('#toggle-filters').setAttribute('aria-expanded',String(open));$('#filters').classList.toggle('mobile-open',open);});
document.addEventListener('keydown',e=>{
 if($('#receipt-dialog').open)return;
 const typing=e.target.matches('input,textarea,select')||e.target.isContentEditable;
 if(e.key==='/'&&!typing){e.preventDefault();$('#search').focus();}
 if(e.key==='Escape'){if(state.query){state.query='';$('#search').value='';render();}$('#search').blur();}
 if(e.key.toLowerCase()==='s'&&!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey){state.savedOnly=!state.savedOnly;reset();}
});
render();
