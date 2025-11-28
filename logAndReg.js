// elements in html
var loginForm = document.getElementById("loginForm");
var registerForm = document.getElementById("registerForm");
var loginMessage = document.getElementById("loginMessage");
var registerMessage = document.getElementById("registerMessage");


function swapForm(form) {
  if (form === "register") {
    loginForm.classList.remove("active");
    loginForm.classList.add("hide-left");
    registerForm.classList.remove("hide-left");
    setTimeout(function () {
      registerForm.classList.add("active");
    }, 50);
  } else {
    registerForm.classList.remove("active");
    registerForm.classList.add("hide-left");
    loginForm.classList.remove("hide-left");
    setTimeout(function () {
      loginForm.classList.add("active");
    }, 50);
  }
}


document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  var username = document.getElementById("regUsername").value.trim();
  var email = document.getElementById("regEmail").value.trim();
  var password = document.getElementById("regPassword").value.trim();


  var user = { username: username, email: email, password: password };
  localStorage.setItem("user", JSON.stringify(user));

  // message success
  registerMessage.innerHTML = '<i class="fa-regular fa-circle-check"></i> Account created successfully!';

  registerMessage.className = "message success";

  // return to login form after 1 second
  setTimeout(function () {
    registerMessage.innerHTML = "";
    swapForm("login")
  }, 1000)
})


document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  var username = document.getElementById("loginUsername").value.trim();
  var password = document.getElementById("loginPassword").value.trim();

  var savedUser = JSON.parse(localStorage.getItem("user"));

  // check usersData 
  if (savedUser && username === savedUser.username && password === savedUser.password) {
    loginMessage.innerHTML = '<i class="fa-regular fa-circle-check"></i> Login successful!';
    loginMessage.className = "message success"
    localStorage.setItem("logIn", "true")
    setTimeout(function () {
    location.replace("index.html")
    }, 1000)
  } else {
    loginMessage.innerHTML = '<i class="fa-regular fa-circle-xmark"></i> Invalid username or password!';
    loginMessage.className = "message error";
  }
})
