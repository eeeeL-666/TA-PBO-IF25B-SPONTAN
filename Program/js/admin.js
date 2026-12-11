// JOBDESK ANGGOTA 3: Dashboard admin dan pencarian kode
document.addEventListener("DOMContentLoaded",()=>{
  const form=document.getElementById("admin-search-form");if(!form)return;
  function renderStats(){
    const orders=getOrders();
    document.getElementById("stat-products").textContent=getProducts().length;
    document.getElementById("stat-orders").textContent=orders.length;
    document.getElementById("stat-pending").textContent=orders.filter(o=>o.status==="Pending").length;
    document.getElementById("stat-confirmed").textContent=orders.filter(o=>o.status==="Confirmed").length;
    const tbody=document.getElementById("orders-table");
    tbody.innerHTML=orders.length?orders.slice(0,8).map(o=>`<tr><td><strong>${o.code}</strong></td><td>${escapeHtml(o.name)}</td><td>${o.startDate}</td><td>${formatRupiah(o.total)}</td><td><span class="status ${o.status==="Confirmed"?"confirmed":""}">${o.status}</span></td></tr>`).join(""):`<tr><td colspan="5" class="table-empty">Belum ada pesanan pada perangkat ini.</td></tr>`;
  }
  function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  form.addEventListener("submit",e=>{
    e.preventDefault();const code=document.getElementById("order-code").value.trim().toUpperCase();
    const order=getOrders().find(o=>o.code.toUpperCase()===code);
    const result=document.getElementById("search-result");
    if(!order){result.innerHTML='<p style="color:#bd4b36">Kode tidak ditemukan. Pastikan kode sama dengan yang diberikan customer pada browser ini.</p>';return;}
    result.innerHTML=`<div class="result-card"><h3>Detail peminjaman <span class="status ${order.status==="Confirmed"?"confirmed":""}">${order.status}</span></h3>
      <div class="result-grid"><div><span>Kode</span><br><strong>${order.code}</strong></div><div><span>Nama customer</span><br><strong>${escapeHtml(order.name)}</strong></div><div><span>WhatsApp</span><br><strong>${escapeHtml(order.phone)}</strong></div><div><span>Tanggal sewa</span><br><strong>${order.startDate} s/d ${order.endDate}</strong></div></div>
      <ul class="result-items">${order.items.map(i=>`<li>${escapeHtml(i.name)} — ${i.qty} × ${formatRupiah(i.price)}</li>`).join("")}</ul>
      <strong>Estimasi per hari: ${formatRupiah(order.total)}</strong>
      ${order.notes?`<p class="muted">Catatan: ${escapeHtml(order.notes)}</p>`:""}
      ${order.status==="Pending"?'<button class="btn btn-orange" id="confirm-order" type="button">Konfirmasi peminjaman</button>':""}
    </div>`;
    const confirm=document.getElementById("confirm-order");
    if(confirm)confirm.onclick=()=>{
      const orders=getOrders(),target=orders.find(o=>o.code===order.code);target.status="Confirmed";saveOrders(orders);renderStats();form.requestSubmit();
    };
  });
  // CRUD katalog: tambah, edit, dan hapus barang dari dashboard admin.
  const productForm=document.getElementById("product-form");
  const productList=document.getElementById("product-admin-list");
  const newProductBtn=document.getElementById("new-product-btn");
  function safeText(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function renderProducts(){
    const products=getProducts();
    productList.innerHTML=products.length?products.map(p=>`<article class="admin-product-row">
      <img src="${safeText(p.image)}" alt="${safeText(p.name)}" onerror="this.src='https://placehold.co/120x100?text=No+Image'">
      <div class="admin-product-info"><strong>${safeText(p.name)}</strong><span>${safeText(p.category)} · Stok ${p.stock}</span><b>${formatRupiah(p.price)} / hari</b></div>
      <div class="admin-product-actions"><button class="small-btn" data-product-edit="${p.id}" type="button">Edit</button><button class="small-btn delete-product" data-product-delete="${p.id}" type="button">Hapus</button></div>
    </article>`).join(""):`<p class="muted">Belum ada barang. Tambahkan barang pertama.</p>`;
    document.getElementById("stat-products").textContent=products.length;
  }
  function resetProductForm(){productForm.reset();productForm.elements.id.value="";productForm.classList.add("hidden");newProductBtn.textContent="＋ Tambah barang";}
  newProductBtn.addEventListener("click",()=>{productForm.reset();productForm.elements.id.value="";productForm.classList.remove("hidden");newProductBtn.textContent="Form barang dibuka";productForm.scrollIntoView({behavior:"smooth",block:"center"});});
  document.querySelectorAll(".cancel-product").forEach(btn=>btn.addEventListener("click",resetProductForm));
  productForm.addEventListener("submit",e=>{
    e.preventDefault();
    const formData=Object.fromEntries(new FormData(productForm).entries());
    const imageUrl=formData.image.trim();
    if(!/^https?:\/\//i.test(imageUrl)){alert("Masukkan URL gambar yang diawali http:// atau https://");return;}
    const products=getProducts();
    const record={id:formData.id?Number(formData.id):Date.now(),name:formData.name.trim(),category:formData.category,price:Number(formData.price),stock:Number(formData.stock),image:imageUrl,capacity:formData.capacity.trim()||"-",weight:formData.weight.trim()||"-",material:formData.material.trim()||"-",description:formData.description.trim()||"Belum ada deskripsi barang."};
    if(record.price<=0||record.stock<0){alert("Harga harus lebih dari 0 dan stok tidak boleh negatif.");return;}
    const index=products.findIndex(p=>p.id===record.id);
    if(index>=0)products[index]=record;else products.unshift(record);
    saveProducts(products);resetProductForm();renderProducts();renderStats();alert("Data barang berhasil disimpan. Katalog customer akan diperbarui pada browser ini.");
  });
  productList.addEventListener("click",e=>{
    const edit=e.target.closest("[data-product-edit]");
    const remove=e.target.closest("[data-product-delete]");
    if(edit){
      const product=getProducts().find(p=>p.id===Number(edit.dataset.productEdit));if(!product)return;
      Object.entries(product).forEach(([key,value])=>{if(productForm.elements[key])productForm.elements[key].value=value;});
      productForm.classList.remove("hidden");newProductBtn.textContent="Edit barang";productForm.scrollIntoView({behavior:"smooth",block:"center"});
    }
    if(remove){
      const id=Number(remove.dataset.productDelete),product=getProducts().find(p=>p.id===id);if(!product)return;
      if(confirm(`Hapus ${product.name} dari katalog?`)){saveProducts(getProducts().filter(p=>p.id!==id));renderProducts();renderStats();}
    }
  });
  renderProducts();
  renderStats();
});
