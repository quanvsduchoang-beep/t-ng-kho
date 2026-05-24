let money = 10000000;

let cart = [];

let currentProduct = null;

let selectedSize = "";

let selectedColor = "";

document.getElementById("money").innerText =
money.toLocaleString();

/* PRODUCTS */

const products = [

{
id:1,
name:"Áo Thun Đen",
price:350000,
category:"ao",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000"
},

{
id:2,
name:"Áo Hoodie",
price:500000,
category:"ao",
image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000"
},

{
id:3,
name:"Áo Sơ Mi",
price:450000,
category:"ao",
image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=1000"
},

{
id:4,
name:"Áo Polo",
price:390000,
category:"ao",
image:"https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=1000"
},

{
id:5,
name:"Áo Sweater",
price:470000,
category:"ao",
image:"https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1000"
},

{
id:6,
name:"Áo Khoác",
price:650000,
category:"ao",
image:"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1000"
},

{
id:7,
name:"Áo Fashion",
price:410000,
category:"ao",
image:"https://images.unsplash.com/photo-1495385794356-15371f348c31?q=80&w=1000"
},

{
id:8,
name:"Áo Basic",
price:280000,
category:"ao",
image:"https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1000"
},

{
id:9,
name:"Áo Denim",
price:610000,
category:"ao",
image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000"
},

{
id:10,
name:"Áo Premium",
price:550000,
category:"ao",
image:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000"
},

/* QUẦN */

{
id:11,
name:"Quần Jean",
price:500000,
category:"quan",
image:"https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1000"
},

{
id:12,
name:"Quần Jogger",
price:420000,
category:"quan",
image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000"
},

{
id:13,
name:"Quần Tây",
price:550000,
category:"quan",
image:"https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000"
},

{
id:14,
name:"Quần Short",
price:300000,
category:"quan",
image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000"
},

{
id:15,
name:"Quần Baggy",
price:470000,
category:"quan",
image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000"
},

{
id:16,
name:"Quần Kaki",
price:480000,
category:"quan",
image:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000"
},

{
id:17,
name:"Quần Denim",
price:550000,
category:"quan",
image:"https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1000"
},

{
id:18,
name:"Quần Cargo",
price:530000,
category:"quan",
image:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000"
},

{
id:19,
name:"Quần Streetwear",
price:580000,
category:"quan",
image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000"
},

{
id:20,
name:"Quần Premium",
price:700000,
category:"quan",
image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=1000"
},

/* PHỤ KIỆN */

{
id:21,
name:"Đồng Hồ",
price:900000,
category:"phukien",
image:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1000"
},

{
id:22,
name:"Nhẫn",
price:350000,
category:"phukien",
image:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1000"
},

{
id:23,
name:"Lắc Tay",
price:300000,
category:"phukien",
image:"https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=1000"
},

{
id:24,
name:"Dây Chuyền",
price:400000,
category:"phukien",
image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=1000"
},

{
id:25,
name:"Ví Da",
price:500000,
category:"phukien",
image:"https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1000"
}

];

/* RENDER */

function renderProducts(list){

  const container =
    document.getElementById("products");

  container.innerHTML = "";

  list.forEach(product => {

    container.innerHTML += `

    <div class="card">

      <img src="${product.image}">

      <h3>${product.name}</h3>

      <p>${product.price.toLocaleString()}đ</p>

      <button onclick="openProduct(${product.id})">
        Mua Ngay
      </button>

    </div>

    `;

  });

}

renderProducts(products);

/* CATEGORY */

function showCategory(category){

  const filtered =
    products.filter(p =>
      p.category === category
    );

  renderProducts(filtered);

}

function showAllProducts(){

  renderProducts(products);

}

/* MODAL */

function openProduct(id){

  currentProduct =
    products.find(p => p.id === id);

  document.getElementById("modal").style.display =
    "flex";

  document.getElementById("modalName").innerText =
    currentProduct.name;

  document.getElementById("modalPrice").innerText =
    currentProduct.price.toLocaleString() + "đ";

  document.getElementById("modalImage").src =
    currentProduct.image;

}

function closeModal(){

  document.getElementById("modal").style.display =
    "none";

}

/* SIZE */

function selectSize(element,size){

  selectedSize = size;

  document
  .querySelectorAll(".size-btn")
  .forEach(btn =>
    btn.classList.remove("size-active")
  );

  element.classList.add("size-active");

}

/* COLOR */

function selectColor(element,color){

  selectedColor = color;

  document
  .querySelectorAll(".color")
  .forEach(c =>
    c.classList.remove("color-active")
  );

  element.classList.add("color-active");

}

/* ADD CART */

function addToCart(){

  const quantity =
    parseInt(
      document.getElementById("quantity").value
    );

  if(selectedSize === "" ||
     selectedColor === ""){

    alert("Chọn size và màu");

    return;

  }

  cart.push({

    ...currentProduct,

    size:selectedSize,

    color:selectedColor,

    quantity:quantity

  });

  updateCart();

  closeModal();

}

/* UPDATE CART */

function updateCart(){

  const cartItems =
    document.getElementById("cartItems");

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item,index)=>{

    total += item.price * item.quantity;

    cartItems.innerHTML += `

    <div class="cart-item">

      <img src="${item.image}">

      <div>

        <h4>${item.name}</h4>

        <p>Size: ${item.size}</p>

        <p>Màu: ${item.color}</p>

        <p>${item.price.toLocaleString()}đ</p>

        <div class="quantity-box">

          <button onclick="minus(${index})">
            -
          </button>

          <span>${item.quantity}</span>

          <button onclick="plus(${index})">
            +
          </button>

        </div>

        <h3>
          ${(item.price * item.quantity)
          .toLocaleString()}đ
        </h3>

        <button class="delete-btn"
        onclick="removeItem(${index})">

          Xóa

        </button>

      </div>

    </div>

    `;

  });

  document.getElementById("cartCount").innerText =
    cart.length;

  document.getElementById("totalPrice").innerText =
    "Tổng: " + total.toLocaleString() + "đ";

}

/* + */

function plus(index){

  cart[index].quantity++;

  updateCart();

}

/* - */

function minus(index){

  if(cart[index].quantity > 1){

    cart[index].quantity--;

  }

  updateCart();

}

/* DELETE */

function removeItem(index){

  cart.splice(index,1);

  updateCart();

}

/* CART */

function openCart(){

  document.getElementById("cart").style.right =
    "0";

}

function closeCart(){

  document.getElementById("cart").style.right =
    "-420px";

}

/* CHECKOUT */

function checkout(){

  let total = 0;

  cart.forEach(item=>{

    total += item.price * item.quantity;

  });

  if(total > money){

    document.getElementById("message")
    .innerText =
    "Thanh toán thất bại - Không đủ tiền";

    return;

  }

  money -= total;

  document.getElementById("money").innerText =
    money.toLocaleString();

  document.getElementById("message")
  .innerText =
  "Thanh toán thành công";

  cart = [];

  updateCart();

}