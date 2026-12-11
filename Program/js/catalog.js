// JOBDESK ANGGOTA 1: Landing page dan katalog
document.addEventListener("DOMContentLoaded",()=>{
  const grid=document.getElementById("product-grid");
  if(!grid)return;
  let activeCategory="Semua";
  const search=document.getElementById("search-input");
  const empty=document.getElementById("empty-state");
  function render(){
    const term=search.value.toLowerCase().trim();
    const filtered=getProducts().filter(p=>(activeCategory==="Semua"||p.category===activeCategory)&&(`${p.name} ${p.category}`).toLowerCase().includes(term));
    grid.innerHTML=filtered.map(p=>`
      <article class="product-card">
        <div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="stock-tag">Tersedia · ${p.stock}</span></div>
        <div class="product-info"><h3>${p.name}</h3><div class="product-price">${formatRupiah(p.price)} <small>/ hari</small></div>
        <p class="product-meta">${p.category} · Stok ${p.stock} unit</p>
        <a class="btn btn-orange" href="detail.html?id=${p.id}">Lihat detail →</a></div>
      </article>`).join("");
    empty.classList.toggle("hidden",filtered.length>0);
  }
  document.getElementById("category-filters").addEventListener("click",e=>{
    const btn=e.target.closest("[data-category]");if(!btn)return;
    activeCategory=btn.dataset.category;
    document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("selected",b===btn));render();
  });
  search.addEventListener("input",render);
  render();updateCartBadges();
});
