const STORAGE_KEY = "selectedImage";
const main = document.getElementById('main');
const back = document.getElementById('back');

back.addEventListener('click', ()=> history.back());

const raw = localStorage.getItem(STORAGE_KEY);
if(!raw){
  main.innerHTML = `<div class="empty"><div style="font-size:1.1rem">No image selected</div><div class="subtitle">Pick one from the homepage.</div><button class="btn" onclick="location.href='index.html'">Go home</button></div>`;
} else {
  try{
    const d = JSON.parse(raw);
    const title = d.alt_description || d.description || "Untitled";
    const user = (d.user && d.user.name) || "Unknown";
    const profile = (d.user && d.user.profile_image && d.user.profile_image.medium) || '';
    const full = (d.urls && (d.urls.full||d.urls.raw||d.urls.regular)) || d.urls && d.urls.small || '';
    const download = d.links && (d.links.download_location||d.links.download) || full;
    const likes = d.likes || 0;
    const camera = d.exif && d.exif.model ? d.exif.model : '';
    const tags = Array.isArray(d.tags) ? d.tags.map(t => t.title || t).slice(0,8) : [];

    main.innerHTML = `
      <div class="panel">
        <section class="image-card">
          <div class="image-wrap"><img src="${full}" alt="${escape(title)}"></div>
          <div class="image-meta"><div>Resolution: ${d.width||'?' } × ${d.height||'?'}</div><div>Source: Unsplash</div></div>
        </section>

        <aside class="details">
          <div>
            <div class="title">${escape(title)}</div>
            <div class="subtitle">by <strong>${escape(user)}</strong></div>

            <div class="profile" style="margin-top:8px">
              ${profile? `<img src="${profile}" alt="${escape(user)}">` : ''}
              <div><div class="name">${escape(user)}</div><div class="follow" style="color:var(--muted)">${escape(d.user && d.user.location || '')}</div></div>
            </div>

            <div class="stats" style="margin-top:10px">
              <div><i class="fa-solid fa-heart"></i> ${likes}</div>
              ${camera? `<div><i class="fa-solid fa-camera"></i> ${escape(camera)}</div>` : ''}
              <div>${d.created_at? new Date(d.created_at).toLocaleDateString():''}</div>
            </div>

            <div class="actions" style="margin-top:10px">
              <a class="btn primary" id="dl" href="${download}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-download"></i> Download</a>
              <button class="btn" id="save"><i class="fa-solid fa-bookmark"></i> Save</button>
              ${d.user && d.user.links && d.user.links.html? `<a class="btn" href="${d.user.links.html}" target="_blank" rel="noopener">Profile</a>`:''}
            </div>

            <div class="desc" style="margin-top:10px">${escape(d.description||d.alt_description||'')}</div>
            ${tags.length? `<div class="tags" style="margin-top:10px">${tags.map(t=>`<span class="tag">${escape(t)}</span>`).join('')}</div>` : ''}
          </div>
        </aside>
      </div>
    `;

    document.getElementById('save').addEventListener('click', ()=>{
      const key='savedImages';
      const arr = JSON.parse(localStorage.getItem(key)||'[]');
      if(!d.id || !arr.find(i=>i.id===d.id)) arr.unshift(d);
      localStorage.setItem(key, JSON.stringify(arr));
      alert('Saved locally');
    });

    // best-effort register download (Unsplash)
    document.getElementById('dl').addEventListener('click', ()=>{
      if(d.links && d.links.download_location && d.id){
        fetch(`${d.links.download_location}&client_id=YOUR_CLIENT_ID`).catch(()=>{});
      }
    });

  }catch(e){
    main.innerHTML = `<div class="empty">Invalid image data</div>`;
    console.error(e);
  }
}

function escape(s){ if(!s) return ''; return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;'); }
