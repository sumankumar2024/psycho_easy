function loginUser(){
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const msg = document.getElementById("loginMsg");

  if(email === "" || password === ""){
    msg.style.color = "red";
    msg.textContent = "Please fill all fields";
    return;
  }

  // TEMP FRONTEND LOGIN (REMOVE AFTER BACKEND)
  if(email === "test@gmail.com" && password === "1234"){
    msg.style.color = "green";
    msg.textContent = "Login successful!";
    setTimeout(() => {
      window.location.href = "home.html";
    }, 1000);
  } else {
    msg.style.color = "red";
    msg.textContent = "Invalid email or password";
  }
}
