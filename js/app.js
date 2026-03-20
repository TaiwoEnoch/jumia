let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart(){
  localStorage.setItem('cart', JSON.stringify(cart));
}

function showToast(){
  const t = document.getElementById('toast');
  if(!t) return;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2000);
}

function addToCart(id){
  const item = cart.find(p=>p.id===id);

  if(item) item.qty++;
  else {
    const product = products.find(p=>p.id===id);
    cart.push({...product, qty:1});
  }

  saveCart();
  updateCount();
  showToast();
}

function updateCount(){
  const el = document.getElementById('count');
  if(el){
    el.textContent = cart.reduce((a,c)=>a+c.qty,0);
  }
}

function renderProducts(list){
  const container = document.getElementById('products');
  if(!container) return;

  container.innerHTML = list.map(p=>`
    <div class="card">
      <a href="product.html?id=${p.id}">
        <img src="${p.image}">
        <h3>${p.name}</h3>
      </a>
      <p>$${p.price}</p>
      <button class="btn" onclick="addToCart(${p.id})">Add</button>
    </div>
  `).join('');
}

/* SEARCH */
const search = document.getElementById('search');
if(search){
  search.addEventListener('input', ()=>{
    const val = search.value.toLowerCase();
    renderProducts(products.filter(p =>
      p.name.toLowerCase().includes(val)
    ));
  });
}

/* HERO SLIDER */
let current = 0;
const slides = document.querySelectorAll('.hero img');

setInterval(()=>{
  if(slides.length === 0) return;
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
},3000);

/* INIT */
renderProducts(products);
updateCount();