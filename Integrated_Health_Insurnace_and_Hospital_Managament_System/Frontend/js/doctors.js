//importing helper functions from utils.js

import {
  getPatients,
  setPatients,
  getDoctors,
  setDoctors,
  getAdmissions,
  setAdmissions,
  getTreatments,
  setTreatments,
  getBills,
  setBills,
  getInsuranceCompanyData,
  setInsuranceCompanyData,
  getPolicies,
  setPolicies,
  getClaims,
  setClaims,
} from "./utils.js";

//retrieving patient records from local storage
let patients = getPatients();

//retrieving doctor records from local storage
let doctors = getDoctors();

//retrieving admissions table records from local storage
let admissions = getAdmissions();

//retrieving treatments table records from local storage
let treatments = getTreatments();

//retrieving billing table records from local storage
let bills = getBills();

//retrieving insurancecompany table records from local storage
let insuranceCompanyData = getInsuranceCompanyData();

//retrieving policy table records from local storage
let policyData = getPolicies();

//retrieving claim table records from local storage
let claimData = getClaims();

//doctor page  script begins..
if (document.getElementById("doctorContainer")) {
  //creating variables for each html element using element Id
  const doctorContainer = document.getElementById("doctorContainer");
  const searchDoctor = document.getElementById("searchDoctor");
  const filterSpecialization = document.getElementById("filterSpecialization");
  const openDoctorModal = document.getElementById("openDoctorModal");
  const closeDoctorModal = document.getElementById("closeDoctorModal");
  const doctorModal = document.getElementById("doctorModal");
  const doctorForm = document.getElementById("doctorForm");

  const doctorModalTitle = document.getElementById("doctorModalTitle");
  const doctorEditIndex = document.getElementById("doctorEditIndex");

  const doctorName = document.getElementById("doctorName");
  const doctorSpecialization = document.getElementById("doctorSpecialization");
  const doctorPhone = document.getElementById("doctorPhone");

  //function to generate doctor Id automatically in this format:DOC001-DOC999
  function generateDoctorId() {
    const nextNumber = doctors.length + 1;
    return "DOC" + String(nextNumber).padStart(3, "0");
  }

  //function to update card values dynamically
  function updateDoctorStats() {
    document.getElementById("totalDoctors").textContent = doctors.length;
  }

  // function to render doctors data on doctor page
  function renderDoctors() {
    let doctors = getDoctors();
    const searchValue = searchDoctor.value.toLowerCase();
    const specializationValue = filterSpecialization.value;

    //arrow function with filter array method to filter doctor records based on search and specialization filter value
    const filteredDoctors = doctors.filter((doctor) => {
      const matchesSearch =
        doctor.id.toLowerCase().includes(searchValue) ||
        doctor.name.toLowerCase().includes(searchValue);

      const matchesSpecialization =
        specializationValue === "" ||
        doctor.specialization === specializationValue;

      return matchesSearch && matchesSpecialization;
    });

    doctorContainer.innerHTML = "";

    filteredDoctors.forEach((doctor) => {
      const card = document.createElement("div");
      card.classList.add("doctor-card");

      card.innerHTML = `
      <div class="doctor-img">
        <img src="${doctor.profileImg || "../assets/images/doc.jpg"}" />
        <input type="file" class="imgUpload" data-id="${doctor.id}" hidden />
      </div>

      <div class="doctor-info">
        <h3>${doctor.name}</h3>
        <p><strong>ID:</strong> ${doctor.id}</p> 
        <p><strong>Specialiazation:</strong> ${doctor.specialization}</p>
        <p><strong>Phone:</strong> ${doctor.phone}</p>

        <button class="action-btn" onclick="editDoctor('${doctor.id}')">Edit</button>
        <button class="action-btn" onclick="deleteDoctor('${doctor.id}')">Delete</button>
      </div>
      `;

      card.querySelector("img").addEventListener("click", () => {
        card.querySelector(".imgUpload").click();
      });
      doctorContainer.appendChild(card);
    });

    updateDoctorStats();
  }

  //Event listener to open add-doctor modal when button is clicked
  openDoctorModal.addEventListener("click", () => {
    doctorForm.reset();
    doctorEditIndex.value = "";
    doctorModalTitle.textContent = "Add Doctor";
    doctorModal.style.display = "flex";
  });

  //Event listener to close add-doctor modal when button is clicked
  closeDoctorModal.addEventListener("click", () => {
    doctorModal.style.display = "none";
  });

  //event listener to close modal when clicked anywhere outside the modal while it is open
  window.addEventListener("click", (event) => {
    if (event.target === doctorModal) {
      doctorModal.style.display = "none";
    }
  });

  //function to create data object from doctor form and save it
  doctorForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let doctors = getDoctors();

    const newDoctor = {
      id:
        doctorEditIndex.value === ""
          ? generateDoctorId()
          : doctors[doctorEditIndex.value].id,

      name: doctorName.value.trim(),
      specialization: doctorSpecialization.value,
      phone: doctorPhone.value.trim(),
      profileImg:
        doctorEditIndex.value === ""
          ? "" // new doctor
          : doctors[doctorEditIndex.value].profileImg,
    };

    if (doctorEditIndex.value === "") {
      doctors.push(newDoctor);
    } else {
      doctors[doctorEditIndex.value] = newDoctor;
    }
    setDoctors(doctors);

    doctorModal.style.display = "none";
    doctorForm.reset();

    renderDoctors();
  });

  //function to edit existing doctor data
  function editDoctor(id) {
    let doctors = getDoctors();
    const index = doctors.findIndex((doctor) => doctor.id === id);
    const doctor = doctors[index];

    doctorEditIndex.value = index;
    doctorName.value = doctor.name;
    doctorSpecialization.value = doctor.specialization;
    doctorPhone.value = doctor.phone;

    doctorModalTitle.textContent = "Edit Doctor";
    doctorModal.style.display = "flex";
  }

  //function to delete doctor record
  function deleteDoctor(id) {
    let doctors = getDoctors();
    const index = doctors.findIndex((doctor) => doctor.id === id);

    if (confirm("Are you sure you want to delete this doctor?")) {
      doctors.splice(index, 1);
      setDoctors(doctors);
      renderDoctors();
    }
  }

  window.editDoctor = editDoctor;
  window.deleteDoctor = deleteDoctor;

  //Event listeners for search and specilaization filter options

  searchDoctor.addEventListener("input", renderDoctors);
  filterSpecialization.addEventListener("change", renderDoctors);

  document.addEventListener("change", function (e) {
    if (e.target.classList.contains("imgUpload")) {
      const file = e.target.files[0];
      const doctorId = e.target.dataset.id;

      const reader = new FileReader();

      reader.onload = function () {
        let doctors = getDoctors();
        const index = doctors.findIndex((d) => d.id === doctorId);

        doctors[index].profileImg = reader.result;

        setDoctors(doctors);
        renderDoctors();
      };

      if (file) {
        reader.readAsDataURL(file);
      }
    }
  });

  renderDoctors();
}

//doctor page  script ends..
