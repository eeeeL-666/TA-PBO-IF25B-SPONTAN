// DATA DEMO HIKERENT
// Tahap frontend: data ini sementara. Pada tahap berikutnya akan dipindahkan ke Supabase.
const PRODUCTS = [
  {id:1,name:"Tenda Dome 4P",category:"Tenda",price:75000,stock:5,capacity:"4 orang",weight:"2,5 kg",material:"Polyester",description:"Tenda dome untuk empat orang dengan ruang yang nyaman, cocok untuk perjalanan camping bersama teman.",image:"https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=900&q=80"},
  {id:2,name:"Carrier 60L",category:"Carrier",price:50000,stock:7,capacity:"60 liter",weight:"1,8 kg",material:"Nylon",description:"Carrier berkapasitas besar dengan kompartemen luas untuk membawa kebutuhan hiking beberapa hari.",image:"https://images.unsplash.com/photo-1622260614153-03223fb72052?auto=format&fit=crop&w=900&q=80"},
  {id:3,name:"Sleeping Bag",category:"Tidur",price:35000,stock:9,capacity:"1 orang",weight:"900 gram",material:"Polyester",description:"Sleeping bag ringan untuk menjaga kenyamanan dan kehangatan saat beristirahat di alam terbuka.",image:"https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=900&q=80"},
  {id:4,name:"Kompor Portable",category:"Masak",price:25000,stock:6,capacity:"1 set",weight:"400 gram",material:"Stainless steel",description:"Kompor portable praktis untuk memasak makanan dan minuman selama kegiatan outdoor.",image:"https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80"},
  {id:5,name:"Trekking Pole",category:"Lainnya",price:20000,stock:10,capacity:"Adjustable",weight:"500 gram",material:"Aluminium",description:"Tongkat trekking yang membantu menjaga keseimbangan saat melewati jalur menanjak atau menurun.",image:"https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80"},
  {id:6,name:"Headlamp",category:"Lainnya",price:15000,stock:12,capacity:"LED",weight:"120 gram",material:"Plastik ABS",description:"Lampu kepala untuk membantu penerangan ketika berjalan atau beraktivitas pada kondisi minim cahaya.",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"},
  {id:7,name:"Matras Camping",category:"Tidur",price:20000,stock:8,capacity:"1 orang",weight:"600 gram",material:"Foam",description:"Matras ringan sebagai alas istirahat agar lebih nyaman saat camping.",image:"https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=900&q=80"},
  {id:8,name:"Nesting Set",category:"Masak",price:18000,stock:4,capacity:"2-3 orang",weight:"700 gram",material:"Aluminium",description:"Peralatan masak ringkas untuk menyiapkan makanan selama perjalanan hiking.",image:"https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=900&q=80"}
];
const PRODUCTS_KEY = "hikerent_products";
const CART_KEY = "hikerent_cart";
const ORDERS_KEY = "hikerent_orders";
// Inisialisasi katalog demo hanya sekali. Setelah itu katalog dibaca dari localStorage.
function getProducts(){
  try {
    const saved=localStorage.getItem(PRODUCTS_KEY);
    if(saved!==null) return JSON.parse(saved);
    localStorage.setItem(PRODUCTS_KEY,JSON.stringify(PRODUCTS));
  } catch(error) { console.warn("Katalog lokal tidak dapat dibaca",error); }
  return PRODUCTS;
}
function saveProducts(products){localStorage.setItem(PRODUCTS_KEY,JSON.stringify(products));}

function formatRupiah(value){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);}
function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY))||[];}catch{return [];}}
function saveCart(cart){localStorage.setItem(CART_KEY,JSON.stringify(cart));}
function getOrders(){try{return JSON.parse(localStorage.getItem(ORDERS_KEY))||[];}catch{return [];}}
function saveOrders(orders){localStorage.setItem(ORDERS_KEY,JSON.stringify(orders));}
function cartCount(){return getCart().reduce((sum,item)=>sum+item.qty,0);}
function updateCartBadges(){document.querySelectorAll("#cart-count").forEach(el=>el.textContent=cartCount());}
