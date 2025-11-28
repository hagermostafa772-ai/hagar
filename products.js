// chec log in

var isLoggedIn = localStorage.getItem("logIn")
if (isLoggedIn !== "true") {
location.assign("logAndReg.html")
}

// log out

var logoutBtn = document.getElementById("logoutBtn");
logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("logIn")
  location.replace("logAndReg.html")
});

// loading products
var allProducts = [];

function loadAllProducts() {
  var xhr = new XMLHttpRequest();
  xhr.open("GET", "https://fakestoreapi.com/products")
  xhr.send()

  xhr.addEventListener("readystatechange", function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      allProducts = JSON.parse(xhr.responseText)
      // console.log(allProducts)
      displayProducts(allProducts)
    }
  })
}

// display products

function displayProducts(products) {
  var container = document.getElementById("allProducts")
  container.innerHTML = ""

  for (var i = 0; i < products.length; i++) {
    let prod = products[i]

    var card = document.createElement("div")
    card.classList.add("product-card")


        var rating =  prod.rating.rate 
        var count = prod.rating.count 

        card.innerHTML = '<img src="' + prod.image + '" alt="' + prod.title + '">' +
                        '<h4>' + prod.title + '</h4>' +
                        '<p>$' + prod.price + '</p>' +
                        '<p>⭐ ' + rating + ' (' + count + ' reviews)</p>'

    // products details 
    
    card.addEventListener("click", function () {
      localStorage.setItem("ProductId", prod.id);
      location.assign("prodDetails.html")
    })
    
        container.appendChild(card)
  }
}

//  search
document.getElementById("searchBox").addEventListener("keyup", function (e) {
  var char = e.target.value.toLowerCase()
  var filtered = allProducts.filter(function (e) {
    return e.title.toLowerCase().includes(char)
  })
  displayProducts(filtered)
})

//  filter by category

document.getElementById("categoryFilter").addEventListener("change", function (e) {
  var cat = e.target.value;
  if (cat.toLowerCase() === "all") {
    displayProducts(allProducts)
  } 
  else {
    var filter = allProducts.filter(function (ele) {
      return ele.category.toLowerCase() === cat.toLowerCase()
    })
    displayProducts(filter)
  }
})

loadAllProducts();


