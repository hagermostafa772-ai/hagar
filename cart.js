// chech log in
var isLoggedIn = localStorage.getItem("logIn");
if (isLoggedIn !== "true") {
  location.replace("logAndReg.html");
}

// logOut
var logoutBtn = document.getElementById("logoutBtn")
logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("logIn")
  location.replace("logAndReg.html")
});

// loadTheCart

function loadCart() {
  var cart = JSON.parse(localStorage.getItem("cart"))
  if (!cart || cart.length === 0) {
    document.getElementById("cartContent").innerHTML =
      "<p class='text-center text-muted fs-4'>Sorry! Your Cart is Empty</p>"
    return
  }

  var cartTable = document.getElementById("cartTable")
  cartTable.innerHTML = ""
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var Product = cart[i];
    var totalProduct = Product.price * Product.quantity
    total += totalProduct

    var row = document.createElement("tr")
    row.innerHTML =
      '<td><img src="' + Product.image + '" width="70" height="70"></td>' +
      '<td>' + Product.title + '</td>' +
      '<td>$' + Product.price.toFixed(2) + '</td>' +
      '<td><input type="number" min="1" value="' + Product.quantity + '" class="form-control quantity-input" data-id="' + Product.id + '"></td>' +
      '<td>$' + totalProduct.toFixed(2) + '</td>' +
      '<td><button class="btn btn-danger btn-sm remove-btn" data-id="' + Product.id + '"><i class="fa-solid fa-trash"></i></button></td>';

    cartTable.appendChild(row);
  }

  document.getElementById("totalPrice").innerText =
    "Total: $" + total.toFixed(2)

  updateDeleteCart()
}

// update quantity and remove Product 

function updateDeleteCart() {
  var cart = JSON.parse(localStorage.getItem("cart"));

 // update quantity

  var inputs = document.getElementsByClassName("quantity-input");
  for (var i = 0; i < inputs.length; i++) {
    inputs[i].addEventListener("change", function (e) {
      var id = parseInt(e.target.getAttribute("data-id"));
      var Product = cart.find(function (ele) {
        return ele.id === id
      });
      if (Product) {
        Product.quantity = parseInt(e.target.value);
        localStorage.setItem("cart", JSON.stringify(cart));
        loadCart()
      }
    })
  }

 // delete product

  var removeBtns = document.getElementsByClassName("remove-btn")
  for (var j = 0; j < removeBtns.length; j++) {
    removeBtns[j].addEventListener("click", function (e) {
      var id = parseInt(e.target.closest("button").getAttribute("data-id"))
      cart = cart.filter(function (ele) {
        return ele.id !== id
      })
      localStorage.setItem("cart", JSON.stringify(cart))
      loadCart()
    })
  }
}

loadCart()
