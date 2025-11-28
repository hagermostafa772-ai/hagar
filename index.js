

// check for log in

var isLoggedIn = localStorage.getItem("logIn")
if (isLoggedIn !== "true") {
location.assign("logAndReg.html")
}

//  log out

var logoutBtn = document.getElementById("logoutBtn");
logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("logIn");
  location.replace("logAndReg.html");
})

// loading some featured products to display

var card;

function loadFeaturedProducts() {
  var xhr = new XMLHttpRequest();
  xhr.open("GET", "https://fakestoreapi.com/products");
  xhr.send()

  xhr.addEventListener ("readystatechange",  function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      var allProducts = JSON.parse(xhr.response);
      // console.log(allProducts)
      var featured = allProducts.slice(0, 4);

      var container = document.getElementById("featuredProducts");
      container.innerHTML = ""

      for (var i = 0; i < featured.length; i++) {
        let prod = featured[i];

       card = document.createElement("div")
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
                          location.assign("prodDetails.html");
                        })

        container.appendChild(card)
      }
    }
  }) 

}

loadFeaturedProducts();
