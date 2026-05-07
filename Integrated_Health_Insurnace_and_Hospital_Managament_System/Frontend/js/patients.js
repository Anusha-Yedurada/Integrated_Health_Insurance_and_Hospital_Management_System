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

//patient page  script begins..
if (document.getElementById("patientTableBody")) {
  //creating variables for each html element using element Id
  const patientTableBody = document.getElementById("patientTableBody");
  const searchPatient = document.getElementById("searchPatient");
  const filterGender = document.getElementById("filterGender");
  const filterBlood = document.getElementById("filterBlood");

  const openModal = document.getElementById("openModal");
  const closeModal = document.getElementById("closeModal");
  const patientModal = document.getElementById("patientModal");
  const patientForm = document.getElementById("patientForm");

  const editIndex = document.getElementById("editIndex");
  const patientName = document.getElementById("patientName");
  const patientDob = document.getElementById("patientDob");
  const patientGender = document.getElementById("patientGender");
  const patientBlood = document.getElementById("patientBlood");
  const patientPhone = document.getElementById("patientPhone");
  const modalTitle = document.getElementById("modalTitle");

  //function to ensure date choosen is before or equal to today's date
  document.addEventListener("DOMContentLoaded", function () {
    let patientDob = document.getElementById("patientDob");

    if (patientDob) {
      let today = new Date().toISOString().split("T")[0];
      patientDob.max = today;
    }
  });

  // function to render table data on patient page
  function renderPatients() {
    patients = getPatients();
    const searchValue = searchPatient.value.toLowerCase();
    const genderValue = filterGender.value;
    const bloodValue = filterBlood.value;

    patientTableBody.innerHTML = "";

    //arrow function with filter array method to filter patient records based on search, gender and blood group filter values
    const filteredPatients = patients.filter((patient) => {
      const matchesSearch =
        patient.id.toLowerCase().includes(searchValue) ||
        patient.name.toLowerCase().includes(searchValue);

      const matchesGender =
        genderValue === "" || patient.gender === genderValue;
      const matchesBlood = bloodValue === "" || patient.blood === bloodValue;

      return matchesSearch && matchesGender && matchesBlood;
    });

    //creating table row for each filtered patient record
    filteredPatients.forEach((patient) => {
      const row = document.createElement("tr");

      row.innerHTML = `
      <td>${patient.id}</td>
      <td>${patient.name}</td>
      <td>${patient.dob}</td>
      <td>${patient.gender}</td>
      <td>${patient.blood}</td>
      <td>${patient.phone}</td>
      <td>
        <button class="action-btn" onclick="editPatient('${patient.id}')">Edit</button>
        <button class="action-btn" onclick="deletePatient('${patient.id}')">Delete</button>
      </td>
    `;

      patientTableBody.appendChild(row);
    });

    updateStats();
  }

  //function to update card values dynamically
  function updateStats() {
    document.getElementById("totalPatients").textContent = patients.length;
    document.getElementById("malePatients").textContent = patients.filter(
      (patient) => patient.gender === "Male",
    ).length;
    document.getElementById("femalePatients").textContent = patients.filter(
      (patient) => patient.gender === "Female",
    ).length;
    //console.log(document.getElementById("totalPatients"));
  }

  //function to generate patient Id automatically in this format:PAT001-PAT999
  function generatePatientId() {
    const nextNumber = patients.length + 1;
    return "PAT" + String(nextNumber).padStart(3, "0");
  }

  //Event listener to open add-patient modal when button is clicked
  openModal.addEventListener("click", () => {
    patientForm.reset();
    editIndex.value = "";
    modalTitle.textContent = "Add Patient";
    patientModal.style.display = "flex";
  });

  //Event listener to close add-patient modal when button is clicked
  closeModal.addEventListener("click", () => {
    patientModal.style.display = "none";
  });

  //event listener to close modal when clicked anywhere outside the modal while it is open
  window.addEventListener("click", (event) => {
    if (event.target === patientModal) {
      patientModal.style.display = "none";
    }
  });

  //function to create data object from patient form and save it
  patientForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newPatient = {
      id:
        editIndex.value === ""
          ? generatePatientId()
          : patients[editIndex.value].id,
      name: patientName.value.trim(),
      dob: patientDob.value,
      gender: patientGender.value,
      blood: patientBlood.value,
      phone: patientPhone.value.trim(),
    };

    if (editIndex.value === "") {
      patients.push(newPatient);
    } else {
      patients[editIndex.value] = newPatient;
    }
    setPatients(patients);

    patientModal.style.display = "none";
    patientForm.reset();
    renderPatients();
  });

  //function to edit existing patient data
  function editPatient(id) {
    const index = patients.findIndex((patient) => patient.id === id);
    const patient = patients[index];

    editIndex.value = index;
    patientName.value = patient.name;
    patientDob.value = patient.dob;
    patientGender.value = patient.gender;
    patientBlood.value = patient.blood;
    patientPhone.value = patient.phone;

    modalTitle.textContent = "Edit Patient";
    patientModal.style.display = "flex";
  }

  //function to delete patient record
  function deletePatient(id) {
    const index = patients.findIndex((patient) => patient.id === id);

    if (confirm("Are you sure you want to delete this patient?")) {
      patients.splice(index, 1);
      setPatients(patients);
      renderPatients();
    }
  }

  window.editPatient = editPatient;
  window.deletePatient = deletePatient;

  //Event listeners for search, gender and blood group filter options
  searchPatient.addEventListener("input", renderPatients);
  filterGender.addEventListener("change", renderPatients);
  filterBlood.addEventListener("change", renderPatients);

  renderPatients();
}
//patient page  script ends..
