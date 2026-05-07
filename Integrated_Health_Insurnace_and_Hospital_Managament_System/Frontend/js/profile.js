//event listener for logout event
let logoutbtn = document.getElementById("logout");

if (logoutbtn) {
  logoutbtn.addEventListener("click", logout);
}

//function to display successful-logout msg and make loggedInUser object null in sessionStorage
function logout() {
  sessionStorage.setItem("loggedInUser", JSON.stringify(null));
  // alert("Logged out successfully");
  Toastify({
    text: "Logged out successfully",
    duration: 3000,
    style: {
      background: "green",
    },
  }).showToast();
  sessionStorage.removeItem("loggedInUser");
  //timeout function to delay relocation to home page so that toast can be seen
  setTimeout(() => {
    window.location.href = "../index.html";
  }, 1500);
}

document.addEventListener("DOMContentLoaded", loadProfile);

//function to load profile data from loaclStorage onto the profile page
function loadProfile() {
  let profileObj = document.getElementById("welcome-user");

  if (profileObj) {
    let name = document.getElementById("user-name");
    let email = document.getElementById("user-email");
    let role = document.getElementById("user-role");
    let profileImg = document.getElementById("profileImg");

    let loggedUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    if (!loggedUser) {
      return;
    }
    let msg = document.getElementById("pro");
    pro.textContent = "Welcome " + loggedUser.username + "!";
    name.textContent = loggedUser.username;
    email.textContent = loggedUser.email;
    role.textContent = loggedUser.role;
    if (profileImg && loggedUser.profileImg) {
      profileImg.src = loggedUser.profileImg;
    }
  }
}

let imgUpload = document.getElementById("imgUpload");
if (imgUpload) {
  imgUpload.addEventListener("change", upload);
}

//function to update profile-image in profile page
function upload(event) {
  let file = event.target.files[0];

  if (!file) {
    return;
  }

  let reader = new FileReader();

  reader.onload = function () {
    let imgData = reader.result;
    let img = document.getElementById("profileImg");
    if (!img) {
      return;
    }
    img.src = imgData;

    let loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    let userList = JSON.parse(localStorage.getItem("users")) || [];

    if (!loggedInUser) {
      return;
    }
    loggedInUser.profileImg = imgData;
    sessionStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

    for (let u of userList) {
      if (
        u.username === loggedInUser.username &&
        u.email === loggedInUser.email &&
        u.role === loggedInUser.role
      ) {
        u.profileImg = imgData;
        break;
      }
    }
    localStorage.setItem("users", JSON.stringify(userList));
  };
  reader.readAsDataURL(file);
}

let changePasswordBtn = document.getElementById("change-password");
if (changePasswordBtn) {
  changePasswordBtn.addEventListener("click", changePassword);
}

//function to change password in profile page
function changePassword() {
  let loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  let userList = JSON.parse(localStorage.getItem("users")) || [];

  if (!loggedInUser) {
    // alert("No user logged in");
    Toastify({
      text: "No user logged in",
      duration: 3000,
      style: {
        background: "red",
      },
    }).showToast();
    return;
  }
  let oldPassword = prompt("Enter old password");
  if (!oldPassword) {
    return;
  }
  console.log(hash(oldPassword), loggedInUser.password);
  if (hash(oldPassword) !== loggedInUser.password) {
    // alert("Old password is incorrect. Try Again");
    Toastify({
      text: "Old password is incorrect. Try Again",
      duration: 3000,
      style: {
        background: "red",
      },
    }).showToast();
    return;
  }

  let newPassword = prompt("Enter new password");
  if (!newPassword) {
    return;
  }

  let confirmPassword = prompt("Confirm new password");
  if (!confirmPassword) {
    return;
  }

  if (newPassword !== confirmPassword) {
    // alert("New password and confirm password do not match");
    Toastify({
      text: "New password and confirm password do not match",
      duration: 3000,
      style: {
        background: "red",
      },
    }).showToast();
    return;
  }
  let passwordPattern = /^(?=.*[A-Za-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

  if (!passwordPattern.test(newPassword)) {
    // alert(
    //   "Password must contain at least one letter, one number, one special character, and be at least 8 characters long",
    // );
    Toastify({
      text: "Password must contain at least one letter, one number, one special character, and be at least 8 characters long",
      duration: 3000,
      style: {
        background: "red",
      },
    }).showToast();
    return;
  }

  for (let u of userList) {
    if (
      loggedInUser.username === u.username &&
      loggedInUser.email === u.email &&
      loggedInUser.role === u.role
    ) {
      u.password = hash(newPassword);
      loggedInUser.password = hash(newPassword);
      break;
    }
  }

  localStorage.setItem("users", JSON.stringify(userList));
  sessionStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
  Toastify({
    text: "Password change successful",
    duration: 3000,
    style: {
      background: "green",
    },
  }).showToast();
}
