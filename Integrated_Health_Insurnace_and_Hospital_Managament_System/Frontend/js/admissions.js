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

//admission page  script begins..
if (document.getElementById("admissionContainer")) {
  //creating variables for each html element using element Id
  const admissionContainer = document.getElementById("admissionContainer");
  const searchAdmission = document.getElementById("searchAdmission");
  const filterAdmissionType = document.getElementById("filterAdmissionType");
  const statusFilter = document.getElementById("statusFilter");

  const openAdmissionModal = document.getElementById("openAdmissionModal");
  const closeAdmissionModal = document.getElementById("closeAdmissionModal");
  const admissionModal = document.getElementById("admissionModal");
  const admissionForm = document.getElementById("admissionForm");

  const admissionModalTitle = document.getElementById("admissionModalTitle");
  const admissionEditIndex = document.getElementById("admissionEditIndex");

  const admissionPatientId = document.getElementById("admissionPatientId");
  const admissionDate = document.getElementById("admissionDate");
  const dischargeDate = document.getElementById("dischargeDate");
  const admissionType = document.getElementById("admissionType");
  const roomNumber = document.getElementById("roomNumber");

  //function to validate discharge date based on admission date
  function validateDischargeDate() {
    if (admissionDate.value !== "") {
      dischargeDate.min = admissionDate.value;
    }

    if (
      dischargeDate.value !== "" &&
      admissionDate.value !== "" &&
      dischargeDate.value < admissionDate.value
    ) {
      //alert("Discharge date cannot be earlier than admission date");
      Toastify({
        text: "Discharge date cannot be earlier than admission date",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();
      dischargeDate.value = "";
    }
  }

  //Event listeners to validate dates when admission date or discharge date is changed
  admissionDate.addEventListener("change", validateDischargeDate);
  dischargeDate.addEventListener("change", validateDischargeDate);

  //function to set maximum allowed date as today for admission and discharge
  function setAdmissionDateLimits() {
    const today = new Date().toISOString().split("T")[0];
    admissionDate.max = today;
    dischargeDate.max = today;
  }

  //function to generate admission Id automatically in this format:ADM001-ADM999
  function generateAdmissionId() {
    const nextNumber = admissions.length + 1;
    return "ADM" + String(nextNumber).padStart(3, "0");
  }

  //function to update card values dynamically
  function updateAdmissionStats() {
    document.getElementById("totalAdmissions").textContent = admissions.length;

    document.getElementById("emergencyAdmissionsCount").textContent =
      admissions.filter(
        (admission) => admission.admissionType === "Emergency",
      ).length;

    document.getElementById("plannedAdmissionsCount").textContent =
      admissions.filter(
        (admission) => admission.admissionType === "Planned",
      ).length;
  }

  //function to render admission data on admission page
  function renderAdmissions() {
    let admissions = getAdmissions();
    const container = document.getElementById("admissionContainer");

    const searchValue = searchAdmission.value.toLowerCase();
    const filterValue = filterAdmissionType.value;

    const statusValue = statusFilter.value;

    const filteredAdmissions = admissions.filter((admission) => {
      const matchesSearch =
        admission.id.toLowerCase().includes(searchValue) ||
        admission.patientId.toLowerCase().includes(searchValue);

      const matchesType =
        filterValue === "" || admission.admissionType === filterValue;

      const isCompleted = admission.dischargeDate !== "";

      const matchesStatus =
        statusValue === "all" ||
        (statusValue === "completed" && isCompleted) ||
        (statusValue === "ongoing" && !isCompleted);

      return matchesSearch && matchesType && matchesStatus;
    });

    container.innerHTML = "";

    filteredAdmissions.forEach((admission) => {
      const card = document.createElement("div");
      card.classList.add("admission-card");

      // status logic
      const isCompleted = admission.dischargeDate !== "";
      card.classList.add(isCompleted ? "completed" : "ongoing");

      card.innerHTML = `
      <div class="admission-top">
        <h3>${admission.id} (${admission.patientId})</h3>
        <span class="badge bg-${isCompleted ? "success" : "warning"}">
          ${isCompleted ? "Completed" : "Ongoing"}
        </span>
      </div>

      <div class="admission-body">
        <div>
          <p>📅 <strong>From: </strong>${admission.admissionDate} →&nbsp;<strong>To: </strong> ${admission.dischargeDate || "Ongoing"}</p>
          <p><strong>Room: </strong>${admission.roomNumber}</p>
        </div>

        <div>
          <p><strong>Type:</strong> ${admission.admissionType}</p>
        </div>
        
      </div>

      <div class="card-actions">
        <button class="action-btn" onclick="editAdmission('${admission.id}')">Edit</button>
        <button class="action-btn" onclick="deleteAdmission('${admission.id}')">Delete</button>
      </div>
    `;

      container.appendChild(card);
    });

    updateAdmissionStats();
  }

  //Event listener to open add-admission modal when button is clicked
  openAdmissionModal.addEventListener("click", () => {
    admissionForm.reset();
    admissionEditIndex.value = "";
    admissionModalTitle.textContent = "Add Admission";
    setAdmissionDateLimits();
    admissionModal.style.display = "flex";
  });

  //Event listener to close add-admission modal when button is clicked
  closeAdmissionModal.addEventListener("click", () => {
    admissionModal.style.display = "none";
  });

  //event listener to close modal when clicked anywhere outside the modal while it is open
  window.addEventListener("click", (event) => {
    if (event.target === admissionModal) {
      admissionModal.style.display = "none";
    }
  });

  //function to create data object from admission form and save it
  admissionForm.addEventListener("submit", (event) => {
    event.preventDefault();

    //validating discharge date should not be earlier than admission date
    if (
      dischargeDate.value !== "" &&
      dischargeDate.value < admissionDate.value
    ) {
      //alert("Discharge date cannot be earlier than admission date");
      Toastify({
        text: "Discharge date cannot be earlier than admission date",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return;
    }

    //regular expressions to validate patient Id and room number format
    const patientIdPattern = /^PAT[0-9]{3}$/;
    const roomNumberPattern = /^(R[0-9]{3})$/;

    //checking patient Id format
    if (!patientIdPattern.test(admissionPatientId.value.trim().toUpperCase())) {
      // alert("Patient ID must be in format PAT001");
      Toastify({
        text: "Patient ID must be in format PAT001",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return;
    }

    //checking room number format
    if (!roomNumberPattern.test(roomNumber.value.trim().toUpperCase())) {
      // alert("Room number must be in format R101");
      Toastify({
        text: "Room number must be in format R101",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();
      return;
    }

    //checking if patient id exists
    const enteredPatientId = admissionPatientId.value.trim().toUpperCase();

    const patientExists = patients.some(
      (patient) => patient.id === enteredPatientId,
    );

    if (!patientExists) {
      // alert("Entered Patient ID does not exist");
      Toastify({
        text: "Entered Patient ID does not exist",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();
      return;
    }

    const newAdmission = {
      id:
        admissionEditIndex.value === ""
          ? generateAdmissionId()
          : admissions[admissionEditIndex.value].id,
      patientId: admissionPatientId.value.trim().toUpperCase(),
      admissionDate: admissionDate.value,
      dischargeDate: dischargeDate.value,
      admissionType: admissionType.value,
      roomNumber: roomNumber.value.trim().toUpperCase(),
    };

    if (admissionEditIndex.value === "") {
      admissions.push(newAdmission);
    } else {
      admissions[admissionEditIndex.value] = newAdmission;
    }
    setAdmissions(admissions);

    admissionModal.style.display = "none";
    admissionForm.reset();
    renderAdmissions();
  });

  //function to edit existing admission data
  function editAdmission(id) {
    const index = admissions.findIndex((admission) => admission.id === id);
    const admission = admissions[index];

    admissionEditIndex.value = index;
    admissionPatientId.value = admission.patientId;
    admissionDate.value = admission.admissionDate;
    dischargeDate.value = admission.dischargeDate;
    admissionType.value = admission.admissionType;
    roomNumber.value = admission.roomNumber;

    admissionModalTitle.textContent = "Edit Admission";
    setAdmissionDateLimits();
    admissionModal.style.display = "flex";
  }

  //function to delete admission record
  function deleteAdmission(id) {
    const index = admissions.findIndex((admission) => admission.id === id);

    if (confirm("Are you sure you want to delete this admission?")) {
      admissions.splice(index, 1);
      setAdmissions(admissions);
      renderAdmissions();
    }
  }

  window.editAdmission = editAdmission;
  window.deleteAdmission = deleteAdmission;

  //Event listeners for search and admission type filter options
  searchAdmission.addEventListener("input", renderAdmissions);
  filterAdmissionType.addEventListener("change", renderAdmissions);
  statusFilter.addEventListener("change", renderAdmissions);

  setAdmissionDateLimits();
  renderAdmissions();
}
//admission page  script ends..
