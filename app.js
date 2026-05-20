function signup() {

  let user = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;
  let msg = document.getElementById("msg");

  if(user === "" || pass === ""){
    msg.innerText = "Fill all fields";
    return;
  }

    {if(!user.endsWith("@gmail.com")){
    msg.innerText = "Wrong credentials ❌";
    return;} // Gmail check
  
  }
  

  if(pass.length < 8){
    msg.innerText = "Password must be 8+ characters";
    return;
  }

  localStorage.setItem("user", user);
  localStorage.setItem("pass", pass);

  msg.innerText = "Signup successful!";
}


function login(){

  let user = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;
  let msg = document.getElementById("msg");

  let savedUser = localStorage.getItem("user");
  let savedPass = localStorage.getItem("pass");

  // Empty check
  if(user === "" || pass === ""){
    msg.innerText = "Fill all fields";
    return;
  }

  // Gmail check
  if(!user.endsWith("@gmail.com")){
    msg.innerText = "Wrong credentials ❌";
    return;
  }

  // Login check
  if(user === savedUser && pass === savedPass){
    msg.innerText = "Login successful 🚀";

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);

  } else {
    msg.innerText = "Wrong credentials ❌";
  }
}