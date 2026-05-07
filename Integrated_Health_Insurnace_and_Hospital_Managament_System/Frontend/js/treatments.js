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

//treatment page script begins..
if (document.getElementById("treatmentContainer")) {
  //creating variables for each html element using element Id
  const treatmentContainer = document.getElementById("treatmentContainer");
  const searchTreatment = document.getElementById("searchTreatment");

  const openTreatmentModal = document.getElementById("openTreatmentModal");
  const closeTreatmentModal = document.getElementById("closeTreatmentModal");
  const treatmentModal = document.getElementById("treatmentModal");
  const treatmentForm = document.getElementById("treatmentForm");

  const treatmentModalTitle = document.getElementById("treatmentModalTitle");
  const treatmentEditIndex = document.getElementById("treatmentEditIndex");

  const treatmentName = document.getElementById("treatmentName");
  const treatmentAdmissionId = document.getElementById("treatmentAdmissionId");
  const treatmentDoctorId = document.getElementById("treatmentDoctorId");
  const treatmentDate = document.getElementById("treatmentDate");
  const treatmentCost = document.getElementById("treatmentCost");

  //function to set maximum allowed date as today for treatment date
  function setTreatmentDateLimit() {
    const today = new Date().toISOString().split("T")[0];
    treatmentDate.max = today;
  }

  //function to generate treatment Id automatically in this format:TRT001-TRT999
  function generateTreatmentId() {
    const nextNumber = treatments.length + 1;
    return "TRT" + String(nextNumber).padStart(3, "0");
  }

  //function to update card values dynamically
  function updateTreatmentStats() {
    document.getElementById("totalTreatments").textContent = treatments.length;

    document.getElementById("highCostTreatments").textContent =
      treatments.filter((treatment) => treatment.cost >= 20000).length;

    const totalCost = treatments.reduce(
      (sum, treatment) => sum + treatment.cost,
      0,
    );

    document.getElementById("totalTreatmentCost").textContent =
      "₹" + totalCost.toFixed(2);
  }

  //function to validate treatment date based on admission date and discharge date
  function validateTreatmentDateByAdmission() {
    const enteredAdmissionId = treatmentAdmissionId.value.trim().toUpperCase();
    const enteredTreatmentDate = treatmentDate.value;

    const matchedAdmission = admissions.find(
      (admission) => admission.id === enteredAdmissionId,
    );

    if (!matchedAdmission) {
      // alert("Admission ID not found");
      Toastify({
        text: "Admission ID not found",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return false;
    }

    if (enteredTreatmentDate < matchedAdmission.admissionDate) {
      // alert("Treatment date cannot be before admission date: " +
      //     matchedAdmission.admissionDate,
      // );
      Toastify({
        text:
          "Treatment date cannot be before admission date: " +
          matchedAdmission.admissionDate,
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return false;
    }

    if (
      matchedAdmission.dischargeDate !== "" &&
      enteredTreatmentDate > matchedAdmission.dischargeDate
    ) {
      // alert(
      //  "Treatment date cannot be after discharge date: " +
      //     matchedAdmission.dischargeDate,
      // );
      Toastify({
        text:
          "Treatment date cannot be after discharge date: " +
          matchedAdmission.dischargeDate,
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return false;
    }

    return true;
  }

  //function to render data on treatment page
  function renderTreatments() {
    let treatments = getTreatments();
    const searchValue = searchTreatment.value.toLowerCase();

    const filteredTreatments = treatments.filter((treatment) => {
      const matchesSearch =
        treatment.id.toLowerCase().includes(searchValue) ||
        treatment.name.toLowerCase().includes(searchValue);

      return matchesSearch;
    });

    treatmentContainer.innerHTML = "";

    //creating table row for each filtered treatment record
    filteredTreatments.forEach((treatment) => {
      const card = document.createElement("div");
      card.className = "treatment-card";

      card.innerHTML = `
        <div class="treatment-header">
          <span class="arrow">▶</span>
          <span>${treatment.id} (${treatment.name})</span>
          <span>₹${treatment.cost.toFixed(2)}</span>
        </div>

        <div class="treatment-body">
          <p><strong>Admission:</strong> ${treatment.admissionId}</p>
          <p><strong>Doctor:</strong> ${treatment.doctorId}</p>
          <p><strong>Date:</strong> ${treatment.treatmentDate}</p>

          <button class="action-btn" onclick="editTreatment('${treatment.id}')">Edit</button>
          <button class="action-btn" onclick="deleteTreatment('${treatment.id}')">Delete</button>
        </div>
      `;

      //toggle logic for each record
      const header = card.querySelector(".treatment-header");

      header.addEventListener("click", () => {
        card.classList.toggle("active");

        const arrow = header.querySelector(".arrow");
        arrow.textContent = card.classList.contains("active") ? "▼" : "▶";
      });
      if (treatment.cost >= 20000) {
        card.style.borderLeft = "4px solid #ff9800";
      }
      treatmentContainer.appendChild(card);
    });

    updateTreatmentStats();
  }

  //Event listener to open add-treatment modal when button is clicked
  openTreatmentModal.addEventListener("click", () => {
    treatmentForm.reset();
    treatmentEditIndex.value = "";
    treatmentModalTitle.textContent = "Add Treatment";
    setTreatmentDateLimit();
    treatmentModal.style.display = "flex";
  });

  //Event listener to close add-treatment modal when button is clicked
  closeTreatmentModal.addEventListener("click", () => {
    treatmentModal.style.display = "none";
  });

  //event listener to close modal when clicked anywhere outside the modal while it is open
  window.addEventListener("click", (event) => {
    if (event.target === treatmentModal) {
      treatmentModal.style.display = "none";
    }
  });

  //function to create data object from treatment form and save it
  treatmentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    //regular expressions to validate admission Id and doctor Id format
    const admissionIdPattern = /^ADM[0-9]{3}$/;
    const doctorIdPattern = /^DOC[0-9]{3}$/;

    const enteredAdmissionId = treatmentAdmissionId.value.trim().toUpperCase();
    const enteredDoctorId = treatmentDoctorId.value.trim().toUpperCase();
    const enteredCost = Number(treatmentCost.value);

    //checking admission Id format
    if (!admissionIdPattern.test(enteredAdmissionId)) {
      // alert("Admission ID must be in format ADM001");
      Toastify({
        text: "Admission ID must be in format ADM001",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return;
    }

    //checking doctor Id format
    if (!doctorIdPattern.test(enteredDoctorId)) {
      // alert("Doctor ID must be in format DOC001");
      Toastify({
        text: "Doctor ID must be in format DOC001",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return;
    }

    //checking if admission id exists
    const admissionExists = admissions.some(
      (admission) => admission.id === enteredAdmissionId,
    );

    if (!admissionExists) {
      // alert("Entered Admission ID does not exist");
      Toastify({
        text: "Entered Admission ID does not exist",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return;
    }

    //checking if doctor id exists
    const doctorExists = doctors.some(
      (doctor) => doctor.id === enteredDoctorId,
    );

    if (!doctorExists) {
      // alert("Entered Doctor ID does not exist");
      Toastify({
        text: "Entered Doctor ID does not exist",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return;
    }

    //checking treatment cost should be greater than 0
    if (enteredCost <= 0) {
      // alert("Cost must be greater than 0");
      Toastify({
        text: "Cost must be greater than 0",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return;
    }

    //checking treatment cost should not exceed 2 lakhs
    if (enteredCost > 200000) {
      // alert("Cost cannot exceed 2 lakhs");
      Toastify({
        text: "Cost cannot exceed 2 lakhs",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return;
    }

    //checking treatment date validity with admission record
    if (!validateTreatmentDateByAdmission()) {
      return;
    }

    const newTreatment = {
      id:
        treatmentEditIndex.value === ""
          ? generateTreatmentId()
          : treatments[treatmentEditIndex.value].id,
      name: treatmentName.value.trim(),
      admissionId: enteredAdmissionId,
      doctorId: enteredDoctorId,
      treatmentDate: treatmentDate.value,
      cost: enteredCost,
    };

    if (treatmentEditIndex.value === "") {
      treatments.push(newTreatment);
    } else {
      treatments[treatmentEditIndex.value] = newTreatment;
    }
    setTreatments(treatments);

    treatmentModal.style.display = "none";
    treatmentForm.reset();
    renderTreatments();
  });

  //function to edit existing treatment data
  function editTreatment(id) {
    const index = treatments.findIndex((treatment) => treatment.id === id);
    const treatment = treatments[index];

    treatmentEditIndex.value = index;
    treatmentName.value = treatment.name;
    treatmentAdmissionId.value = treatment.admissionId;
    treatmentDoctorId.value = treatment.doctorId;
    treatmentDate.value = treatment.treatmentDate;
    treatmentCost.value = treatment.cost;

    treatmentModalTitle.textContent = "Edit Treatment";
    setTreatmentDateLimit();
    treatmentModal.style.display = "flex";
  }

  //function to delete treatment record
  function deleteTreatment(id) {
    const index = treatments.findIndex((treatment) => treatment.id === id);

    if (confirm("Are you sure you want to delete this treatment?")) {
      treatments.splice(index, 1);
      setTreatments(treatments);
      renderTreatments();
    }
  }

  window.editTreatment = editTreatment;
  window.deleteTreatment = deleteTreatment;

  //Event listener for search
  searchTreatment.addEventListener("input", renderTreatments);

  setTreatmentDateLimit();
  renderTreatments();
}
//treatment page script ends..
