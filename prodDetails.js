// check logIn

var isLoggedIn = localStorage.getItem("logIn")
if (isLoggedIn !== "true") {
  location.replace("logAndReg.html")
}

// logOut

var logoutBtn = document.getElementById("logoutBtn")
logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("logIn")
  location.replace("logAndReg.html")
})

// display prod by using id from localStorage

var productId = localStorage.getItem("ProductId");

if (!productId) {
  document.getElementById("prodDetails").innerHTML = "<p>No product found</p>"
} else {
  var xhr = new XMLHttpRequest();
  xhr.open("GET", "https://fakestoreapi.com/products/" + productId)
  xhr.send()

  xhr.addEventListener("readystatechange", function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      var prod = JSON.parse(xhr.response)
      var container = document.getElementById("prodDetails")

      var card = document.createElement("div")
      card.classList.add("product-card")

      var img = document.createElement("img")
      img.src = prod.image
      img.alt = prod.title

      var details = document.createElement("div")
      details.classList.add("details")

      var title = document.createElement("h2")
      title.innerText = prod.title;

      var price = document.createElement("p")
      price.classList.add("price")
      price.innerText = "$" + prod.price

      var desc = document.createElement("p")
      desc.classList.add("desc")
      desc.innerText = prod.description

      var category = document.createElement("p")
      category.classList.add("category")
      category.innerHTML = "<strong>Category:</strong> " + prod.category

      var rating = document.createElement("p")
      rating.innerHTML =
        "<strong>Rating:</strong><i class='fa-sharp fa-solid fa-star' style='color: gold;'></i> " +
        prod.rating.rate +
        " (" +
        prod.rating.count +
        " reviews)"

        // evevt add to cart
      var btn = document.createElement("button");
      btn.classList.add("addToCartBtn");
      btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i> Add to Cart';

      btn.addEventListener("click", function () {
        addToCart(prod);
      })

      details.appendChild(title);
      details.appendChild(price);
      details.appendChild(desc);
      details.appendChild(category);
      details.appendChild(rating);
      details.appendChild(btn);

      card.appendChild(img);
      card.appendChild(details);
      container.appendChild(card);
    }
  });
}

// function add to cart in event

function addToCart(prod) {

  // create cart if not exist

  let cart
  if (localStorage.getItem("cart")) {
    cart = JSON.parse(localStorage.getItem("cart"));
  } else {
    cart = [];
  }
  // check if product already in cart

  var exist = cart.find(function (ele) {
    return ele.id === prod.id
    })


  if (exist) {
    exist.quantity += 1
  } else {
    cart.push({
      id: prod.id,
      title: prod.title,
      price: prod.price,
      image: prod.image,
      quantity: 1,
    })
  }

  
  localStorage.setItem("cart", JSON.stringify(cart));

  showMessage("Product added to cart successfully!");
}

// message success

function showMessage(text) {
  var message = document.getElementById("messageContainer");
  message.innerHTML = '<i class="fa-solid fa-circle-check"></i> ' + text;
  message.style.display = "block";

  setTimeout(function () {
    message.style.display = "none";
  }, 2500);
}