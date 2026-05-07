//To apply theme when window loads
window.onload = function () {
  let icon = document.querySelector(".toggle-button");
  let themeOption = localStorage.getItem("theme");
  let theme = document.body.classList;
  if (themeOption == "dark" || themeOption == "light") {
    if (themeOption == "light") {
      theme.remove("dark-theme");
      icon.innerHTML = '<i class="bi bi-moon-fill"></i>';
    } else {
      theme.add("dark-theme");
      icon.innerHTML = '<i class="bi bi-sun-fill"></i>';
    }
  } else {
    if (window.matchMedia("(prefers-color-scheme:dark)").matches) {
      theme.add("dark-theme");
      localStorage.setItem("theme", "dark");
      icon.innerHTML = '<i class="bi bi-sun-fill"></i>';
    } else {
      localStorage.setItem("theme", "light");
      icon.innerHTML = '<i class="bi bi-moon-fill"></i>';
    }
  }
};

//function to implement toggle theme
function toggleTheme() {
  let theme = document.body.classList;
  let icon = document.querySelector(".toggle-button");
  theme.toggle("dark-theme");
  if (theme.contains("dark-theme")) {
    icon.innerHTML = '<i class="bi bi-sun-fill"></i>';
    localStorage.setItem("theme", "dark");
  } else {
    icon.innerHTML = '<i class="bi bi-moon-fill"></i>';
    localStorage.setItem("theme", "light");
  }
}

//event to ensure role-based access everytime a page loads

window.addEventListener("load", privileges);

//function to ensure role based access
/* 
Admin: Can access all pages
Doctor: Can access home, patients,tretaments and profile pages
Receptionist: Can access home, patients, admissions, insurance-claims and profile pages
Billing-Staff: Can acess home, patients, billing, insurance-claims and profile pages
*/
function privileges() {
  let loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

  if (!loggedInUser) {
    return;
  }

  let navHome = document.getElementById("nav-home");
  let navPatients = document.getElementById("nav-patients");
  let navDoctors = document.getElementById("nav-doctors");
  let navAdmissions = document.getElementById("nav-admissions");
  let navTreatments = document.getElementById("nav-treatments");
  let navBilling = document.getElementById("nav-billing");
  let navInsurance = document.getElementById("nav-insurance");
  let navProfile = document.getElementById("nav-profile");

  if (navHome) navHome.style.display = "inline-block";
  if (navProfile) navProfile.style.display = "inline-block";

  if (loggedInUser.role === "admin") {
    if (navPatients) navPatients.style.display = "inline-block";
    if (navDoctors) navDoctors.style.display = "inline-block";
    if (navAdmissions) navAdmissions.style.display = "inline-block";
    if (navTreatments) navTreatments.style.display = "inline-block";
    if (navBilling) navBilling.style.display = "inline-block";
    if (navInsurance) navInsurance.style.display = "inline-block";
  }
  if (loggedInUser.role === "doctor") {
    if (navPatients) navPatients.style.display = "inline-block";
    if (navTreatments) navTreatments.style.display = "inline-block";
  }
  if (loggedInUser.role === "receptionist") {
    if (navPatients) navPatients.style.display = "inline-block";
    if (navAdmissions) navAdmissions.style.display = "inline-block";
    if (navInsurance) navInsurance.style.display = "inline-block";
  }
  if (loggedInUser.role === "billing_staff") {
    if (navPatients) navHome.style.display = "inline-block";
    if (navBilling) navBilling.style.display = "inline-block";
    if (navInsurance) navInsurance.style.display = "inline-block";
  }
}
