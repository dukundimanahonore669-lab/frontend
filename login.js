
// ===================================
// ELECTRONIC REPAIR KIRAMBO
// KWINJIRA KW'UMUYOBOZI MU BURYO BWIZEWE
// ===================================

document.getElementById("loginForm").addEventListener("submit", async function(e) {

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    message.textContent = "Turimo kugenzura amakuru yo kwinjira...";
    message.style.color = "blue";

    try {

        const response = await fetch("http://localhost:8082/api/auth/login", {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {

            message.textContent = "Winjiye neza!";
            message.style.color = "green";

            sessionStorage.setItem("erk_admin_logged_in", "true");

            setTimeout(function() {
                window.location.href = "indexadmi.html";
            }, 500);

        } else {

            message.textContent = data.message || "Izina ukoresha cyangwa ijambo ry'ibanga si byo!";
            message.style.color = "red";

        }

    } catch (error) {

        message.textContent = "Ntibishobotse guhuza na seriveri!";
        message.style.color = "red";

        console.error("Ikosa ryo kwinjira:", error);

    }

});


// EREKANA / Hisha IJAMBO RY'IBANGA

document.getElementById("togglePassword").addEventListener("click", function() {

    const password = document.getElementById("password");

    if (password.type === "password") {
        password.type = "text";
        this.textContent = "🙈";
    } else {
        password.type = "password";
        this.textContent = "👁";
    }

});


// WABA WARIBAGIWE IJAMBO RY'IBANGA?

document.getElementById("forgotPassword").addEventListener("click", function(e) {

    e.preventDefault();

    alert("Uburyo bwo kugarura ijambo ry'ibanga ntiburashyirwaho. Baza umuyobozi wa sisitemu.");

});
