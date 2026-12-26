document.getElementById("loginBtn").addEventListener("click", function () {

    const username = document.getElementById("username").value.trim();

    const password = document.getElementById("password").value.trim();

    if (username === "admin" && password === "sjcet2001") {

        localStorage.setItem("adminLoggedIn", "true");

        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Username or Password");

    }

});