const params = new URLSearchParams(location.search);
const id = params.get('id');

async function load(){
  if(!id) { document.getElementById('product').innerText = 'No product selected'; return; }
  const res = await fetch(`/api/products/${id}`);
  if(!res.ok) { document.getElementById('product').innerText = 'Product not found'; return; }
  const p = await res.json();
  const div = document.getElementById('product');
  div.innerHTML = `
    <div class="product-large">
      <img src="${p.image || 'https://via.placeholder.com/800x400'}" alt="${p.name}" />
    </div>
    <h2>${p.name}</h2>
    <p>${p.description || ''}</p>
    <p class="price">₹ ${p.price}</p>
    <button id="add" class="primary">Add to cart</button>
  `;
  document.getElementById('add').onclick = ()=>{
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    const existing = cart.find(i => i.productId === p._id);
    if(existing) existing.qty++;
    else cart.push({ productId: p._id, name: p.name, price: p.price, image: p.image, qty: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart');
    // update count in header if present
    const el = document.getElementById('cartCount2');
    if(el) el.innerText = cart.reduce((s,i)=> s + i.qty, 0);
  };
}

load();
