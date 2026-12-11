// JOBDESK ANGGOTA 2: Detail produk, keranjang, dan checkout
document.addEventListener("DOMContentLoaded",()=>{
  updateCartBadges();
  const detail=document.getElementById("detail-container");
  if(detail){
    const id=Number(new URLSearchParams(location.search).get("id"))||1;
    const products=getProducts();const p=products.find(x=>x.id===id)||products[0];let qty=1;
    detail.innerHTML=`
      <div class="detail-photo"><img src="${p.image}" alt="${p.name}"></div>
      <div class="detail-info"><p class="eyebrow orange-text">${p.category.toUpperCase()} / PERLENGKAPAN HIKING</p><h1>${p.name}</h1>
      <div class="detail-price">${formatRupiah(p.price)} <small>/ hari</small></div><p class="detail-desc">${p.description}</p>
      <ul class="spec-list"><li><span>Kapasitas</span><strong>${p.capacity}</strong></li><li><span>Berat</span><strong>${p.weight}</strong></li><li><span>Material</span><strong>${p.material}</strong></li><li><span>Stok tersedia</span><strong>${p.stock} unit</strong></li></ul>
      <div class="quantity-row"><strong>Jumlah</strong><div class="quantity-control"><button id="qty-minus" type="button">−</button><span id="qty-value">1</span><button id="qty-plus" type="button">+</button></div></div>
      <button class="btn btn-orange" id="add-to-cart">＋ Tambahkan ke keranjang</button> <a class="btn btn-ghost" style="color:var(--navy);border-color:var(--line)" href="index.html#catalog">Kembali</a>
      <p class="muted" id="detail-message"></p></div>`;
    const value=document.getElementById("qty-value");
    document.getElementById("qty-minus").onclick=()=>{qty=Math.max(1,qty-1);value.textContent=qty;};
    document.getElementById("qty-plus").onclick=()=>{qty=Math.min(p.stock,qty+1);value.textContent=qty;};
    document.getElementById("add-to-cart").onclick=()=>{
      const cart=getCart(),existing=cart.find(x=>x.id===p.id);
      if(existing)existing.qty=Math.min(p.stock,existing.qty+qty);else cart.push({id:p.id,qty});
      saveCart(cart);updateCartBadges();document.getElementById("detail-message").textContent="Barang berhasil ditambahkan ke keranjang.";
    };
  }
  const cartItems=document.getElementById("cart-items");
  if(cartItems)renderCart();
  function renderCart(){
    const cart=getCart();
    cartItems.innerHTML=cart.length?cart.map(item=>{
      const p=getProducts().find(x=>x.id===item.id);if(!p)return "";
      return `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${formatRupiah(p.price)} / hari</p><span class="muted">Subtotal: ${formatRupiah(p.price*item.qty)} / hari</span></div>
      <div class="cart-row-actions"><button class="small-btn" data-action="minus" data-id="${p.id}">−</button><strong>${item.qty}</strong><button class="small-btn" data-action="plus" data-id="${p.id}">+</button><button class="remove-btn" data-action="remove" data-id="${p.id}" aria-label="Hapus">×</button></div></div>`;
    }).join(""):`<div class="empty-state">Keranjang masih kosong.<br><a class="text-link" href="index.html#catalog">Jelajahi katalog →</a></div>`;
    const total=cart.reduce((sum,item)=>{const p=getProducts().find(x=>x.id===item.id);return sum+(p?p.price*item.qty:0);},0);
    document.getElementById("cart-subtitle").textContent=`${cart.length} jenis barang`;
    document.getElementById("summary-items").textContent=cart.reduce((s,x)=>s+x.qty,0);
    document.getElementById("summary-total").textContent=formatRupiah(total);
    document.getElementById("show-checkout").disabled=!cart.length;
    document.getElementById("show-checkout").style.opacity=cart.length?1:.5;
    updateCartBadges();
  }
  if(cartItems)cartItems.addEventListener("click",e=>{
    const b=e.target.closest("[data-action]");if(!b)return;
    const id=Number(b.dataset.id),cart=getCart(),item=cart.find(x=>x.id===id),p=getProducts().find(x=>x.id===id);
    if(b.dataset.action==="remove")saveCart(cart.filter(x=>x.id!==id));
    else if(item&&b.dataset.action==="minus"){item.qty--;if(item.qty<=0)saveCart(cart.filter(x=>x.id!==id));else saveCart(cart);}
    else if(item&&b.dataset.action==="plus"){item.qty=Math.min(p.stock,item.qty+1);saveCart(cart);}
    renderCart();
  });
  const showCheckout=document.getElementById("show-checkout");
  if(showCheckout)showCheckout.onclick=()=>{document.getElementById("checkout-panel").classList.remove("hidden");document.getElementById("checkout-panel").scrollIntoView({behavior:"smooth"});};
  const form=document.getElementById("checkout-form");
  if(form)form.addEventListener("submit",e=>{
    e.preventDefault();const cart=getCart();if(!cart.length)return;
    const data=Object.fromEntries(new FormData(form).entries());
    if(new Date(data.endDate)<new Date(data.startDate)){alert("Tanggal selesai tidak boleh sebelum tanggal mulai.");return;}
    const code="HIK-2026-"+Math.random().toString(36).slice(2,8).toUpperCase();
    const items=cart.map(item=>{const p=getProducts().find(x=>x.id===item.id);return {id:p.id,name:p.name,price:p.price,qty:item.qty};});
    const total=items.reduce((s,x)=>s+x.price*x.qty,0);
    const order={code,...data,items,total,status:"Pending",createdAt:new Date().toISOString()};
    const orders=getOrders();orders.unshift(order);saveOrders(orders);saveCart([]);
    document.getElementById("order-result").classList.remove("hidden");
    document.getElementById("order-result").innerHTML=`<p class="eyebrow orange-text">KODE PEMINJAMAN BERHASIL DIBUAT</p><div class="order-code">${code}</div><p class="muted">Simpan kode ini dan kirimkan kepada admin melalui WhatsApp agar pesanan dapat diperiksa.</p><button class="btn btn-orange" id="copy-code" type="button">Salin kode peminjaman</button> <a class="btn btn-ghost" style="color:var(--navy);border-color:var(--line)" href="admin.html">Lihat demo admin</a>`;
    document.getElementById("copy-code").onclick=()=>navigator.clipboard?.writeText(code).then(()=>alert("Kode berhasil disalin."));
    form.classList.add("hidden");renderCart();
  });
});
