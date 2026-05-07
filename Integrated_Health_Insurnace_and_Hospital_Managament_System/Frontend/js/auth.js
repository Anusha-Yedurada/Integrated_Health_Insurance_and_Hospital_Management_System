//event listener for registration event
let registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", register);
}

//function to toggle password visibility
function togglePassword() {
  let password = document.getElementById("password");
  let icon = document.getElementById("toggle-eye");

  if (password.type == "password") {
    password.type = "text";
    icon.innerHTML = '<i class="bi bi-eye-slash-fill"></i>';
  } else {
    password.type = "password";
    icon.innerHTML = '<i class="bi bi-eye-fill"></i>';
  }
}

//hash function to hash the password
function hash(password) {
  let hashValue = 0;
  for (let i = 0; i < password.length; i++) {
    hashValue = ((hashValue * 37) % 10000007) + password.charCodeAt(i);
  }
  return hashValue.toString();
}

//function to validate password
function validatePassword() {
  let password = document.getElementById("password");
  let confirmPassword = document.getElementById("confirmPassword");
  let msg = document.getElementById("message");

  if (password.value !== confirmPassword.value) {
    msg.style.color = "red";
    msg.innerHTML = "Passwords do not match";
  } else {
    msg.style.color = "green";
    msg.innerHTML = "Passwords match";
  }

  if (confirmPassword.value === "") {
    msg.innerHTML = "";
  }
}

//function to check validity of register-form fields and to store data in local-storage
function register(event) {
  event.preventDefault();
  if (!registerForm.checkValidity()) {
    registerForm.reportValidity();
    return;
  }

  let userList = JSON.parse(localStorage.getItem("users")) || [];
  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim().toLowerCase();
  let password = document.getElementById("password");
  let confirmPassword = document.getElementById("confirmPassword");
  let role = document.getElementById("role").value.toLowerCase();

  if (password.value !== confirmPassword.value) {
    // alert("Passwords do not match");
    Toastify({
      text: "Passwords do not match",
      duration: 3000,
      style: {
        background: "red",
      },
    }).showToast();
    return;
  }

  for (let u of userList) {
    if (u.username === username) {
      //alert("Username already exists");
      Toastify({
        text: "Username already exists",
        duration: 3000,
        style: {
          background: "red",
        },
      }).showToast();
      return;
    }
    if (u.email === email) {
      //alert("Email already exists");
      Toastify({
        text: "Email already exists",
        duration: 3000,
        style: {
          background: "red",
        },
      }).showToast();
      return;
    }
  }

  let user = {
    username: username,
    email: email,
    password: hash(password.value),
    role: role,
  };

  sessionStorage.setItem("loggedInUser", JSON.stringify(user));

  userList.push(user);
  localStorage.setItem("users", JSON.stringify(userList));
  registerForm.reset();
  //alert("Registration successful");
  Toastify({
    text: "Registration successful",
    duration: 3000,
    style: {
      background: "green",
    },
  }).showToast();
  //timeout function to delay relocation to home page so that toast can be seen
  setTimeout(() => {
    window.location.href = "home.html";
  }, 1500);
}

// event listener for login action
let loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", login);
}

//function to authenticate user and store logged-in-user data in local-storage
function login(event) {
  event.preventDefault();
  if (!loginForm.checkValidity()) {
    loginForm.reportValidity();
    return;
  }
  let status = false;

  let userList = JSON.parse(localStorage.getItem("users")) || [];
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value;
  let role = document.getElementById("role").value.toLowerCase();
  let profileImg = document.getElementById("profileImg");

  if (userList.length == 0) {
    //alert("No registered users found");
    Toastify({
      text: "No registered users found",
      duration: 3000,
      style: {
        background: "red",
      },
    }).showToast();
    return;
  }
  let user1;
  for (let u of userList) {
    if (
      u.username === username &&
      u.password === hash(password) &&
      u.role === role
    ) {
      user1 = u;
      status = true;
      break;
    }
  }
  if (!status) {
    //alert("Invalid credentials");
    Toastify({
      text: "Invalid Credentials",
      duration: 3000,
      style: {
        background: "red",
      },
    }).showToast();
    return;
  }
  let user = {
    username: username,
    password: hash(password),
    email: user1.email,
    role: role,
    profileImg: user1.profileImg === null ? null : user1.profileImg,
  };

  sessionStorage.setItem("loggedInUser", JSON.stringify(user));

  //alert("Login successful");
  Toastify({
    text: "Login successful",
    duration: 3000,
    style: {
      background: "green",
    },
  }).showToast();
  //timeout function to delay relocation to home page so that toast can be seen
  setTimeout(() => {
    window.location.href = "pages/home.html";
  }, 1500);
}

//forgot password page logic
let forgotForm = document.getElementById("forgotForm");

if (forgotForm) {
  forgotForm.addEventListener("submit", handleForgotPassword);
}

//function to generate a random token
function generateToken() {
  return Math.random().toString(36).substring(2);
}

function handleForgotPassword(e) {
  e.preventDefault();

  emailjs.init("I483nKcNWQ4rFhxmG");

  let email = document.getElementById("username").value.trim().toLowerCase();
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Step 1: Check if email exists
  let user = users.find((u) => u.email === email);

  if (!user) {
    Toastify({
      text: "Email not registered",
      duration: 3000,
      style: { background: "red" },
    }).showToast();
    return;
  }
  console.log("EMAIL:", email);

  // Step 2: Generate token
  let token = generateToken();

  // Step 3: Store token + email
  let expiryTime = Date.now() + 5 * 60 * 1000; // 5 minutes expiry time

  localStorage.setItem("resetToken", token);
  localStorage.setItem("resetEmail", email);
  localStorage.setItem("resetExpiry", expiryTime);

  // Step 4: Create reset link
  let link = `http://127.0.0.1:5500/pages/reset.html?token=${token}`;

  // Step 5: Send email
  emailjs
    .send("service_sbd3f26", "template_9m2za8j", {
      to_email: email,
      reset_link: link,
    })
    .then(() => {
      Toastify({
        text: "Reset link sent to your email",
        duration: 3000,
        style: { background: "green" },
      }).showToast();
    })
    .catch((error) => {
      console.log("FULL ERROR:", error);

      Toastify({
        text: error.text || "Failed to send email",
        duration: 3000,
        style: { background: "red" },
      }).showToast();
    });
}

// reset password logic

let resetForm = document.getElementById("resetForm");

if (resetForm) {
  let params = new URLSearchParams(window.location.search);
  let token = params.get("token");
  let savedToken = localStorage.getItem("resetToken");
  let expiry = localStorage.getItem("resetExpiry");

  if (token !== savedToken || Date.now() > expiry) {
    alert("Invalid or expired link");
    window.location.href = "forget_password.html";
  }

  

  

  resetForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!resetForm.checkValidity()) {
      resetForm.reportValidity();
      return;
    }

    let newPass = document.getElementById("password").value;
    let confirmPass = document.getElementById("confirmPassword").value;

    if (newPass !== confirmPass) {
      alert("Passwords do not match");
      window.location.href = "forget_password.html"; // redirect
      return;
    }

    let email = localStorage.getItem("resetEmail");
    let users = JSON.parse(localStorage.getItem("users")) || [];

    for (let u of users) {
      if (u.email === email) {
        u.password = hash(newPass);
      }
    }

    localStorage.setItem("users", JSON.stringify(users));

    alert("Password updated successfully");

    // Clear token
    localStorage.removeItem("resetToken");
    localStorage.removeItem("resetEmail");

    window.location.href = "../index.html";
  });
}
