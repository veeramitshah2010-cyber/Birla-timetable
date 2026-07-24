const ADMIN_PASSWORD = "VVK@2026";
const WHATSAPP_NUMBER = "917019485656";

function registerUser() {

    let user = {
        name: document.getElementById("name").value,
        address: document.getElementById("address").value,
        phone: document.getElementById("phone").value,
        password: document.getElementById("password").value
    };

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful");
}

function loginUser() {

    let phone = document.getElementById("loginPhone").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let found = users.find(
        u => u.phone === phone && u.password === password
    );

    if(found){
        localStorage.setItem("currentUser", JSON.stringify(found));
        window.location.href = "home.html";
    }else{
        alert("Invalid Login");
    }
}

function adminLogin(){

    let pass = document.getElementById("adminPassword").value;

    if(pass === ADMIN_PASSWORD){

        document.getElementById("adminLogin").style.display = "none";

        document.getElementById("adminPanel").style.display = "block";

        loadUsers();

    }else{
        alert("Wrong Password");
    }
}

function saveMenu(){

    let menu = document.getElementById("menuText").value;

    localStorage.setItem("dailyMenu", menu);

    alert("Menu Updated");
}

function loadUsers(){

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let html = "";

    users.forEach(user => {

        html += `
        <div class="user">
            <b>${user.name}</b><br>
            ${user.phone}<br>
            ${user.address}
        </div>
        `;

    });

    document.getElementById("usersList").innerHTML = html;
}