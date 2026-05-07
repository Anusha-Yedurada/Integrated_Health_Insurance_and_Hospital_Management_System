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

//billing page  script begins..
if (document.getElementById("billForm")) {
  //creating variables for each html element using element Id
  const billForm = document.getElementById("billForm");
  const billAdmissionId = document.getElementById("billAdmissionId");
  const searchBill = document.getElementById("searchBill");

  const summaryBillId = document.getElementById("summaryBillId");
  const summaryPatientName = document.getElementById("summaryPatientName");
  const summaryAdmissionId = document.getElementById("summaryAdmissionId");
  const summaryAdmissionDate = document.getElementById("summaryAdmissionDate");
  const summaryDischargeDate = document.getElementById("summaryDischargeDate");
  const billTreatmentSummaryBody = document.getElementById(
    "billTreatmentSummaryBody",
  );
  const summaryTotalAmount = document.getElementById("summaryTotalAmount");
  const summaryInsuranceAmount = document.getElementById(
    "summaryInsuranceAmount",
  );

  const billRecordsBody = document.getElementById("billRecordsBody");

  const printBillBtn = document.getElementById("printBillBtn");
  const downloadBillBtn = document.getElementById("downloadBillBtn");

  //function to generate bill Id automatically in this format:B101,B102...
  function generateBillId() {
    const nextNumber = bills.length + 101;
    return "B" + nextNumber;
  }

  //function to clear bill summary section
  function clearBillSummary() {
    summaryBillId.textContent = "-";
    summaryPatientName.textContent = "-";
    summaryAdmissionId.textContent = "-";
    summaryAdmissionDate.textContent = "-";
    summaryDischargeDate.textContent = "-";
    summaryTotalAmount.textContent = "0.00";
    summaryInsuranceAmount.textContent = "0.00";
    billTreatmentSummaryBody.innerHTML = "";
  }

  //function to render billing records in table
  function renderBillRecords() {
    let bills = getBills();
    const searchValue = searchBill.value.toLowerCase();
    billRecordsBody.innerHTML = "";

    //arrow function with filter array method to filter bill records based on search value
    const filteredBills = bills.filter((bill) => {
      return (
        bill.id.toLowerCase().includes(searchValue) ||
        bill.patientId.toLowerCase().includes(searchValue) ||
        bill.patientName.toLowerCase().includes(searchValue) ||
        bill.admissionId.toLowerCase().includes(searchValue)
      );
    });

    //creating table row for each filtered billing record
    filteredBills.forEach((bill) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${bill.id}</td>
        <td>${bill.patientId}</td>
        <td>${bill.patientName}</td>
        <td>${bill.totalAmount.toFixed(2)}</td>
        <td>${bill.insurancePaidAmount.toFixed(2)}</td>
        <td>${bill.generatedDate}</td>
        <td><button onclick="viewBill('${bill.id}')">View</button></td>
      `;

      billRecordsBody.appendChild(row);
    });
  }

  //function to fill bill summary section with generated bill details
  function fillBillSummary(billId, admission, patient, relatedTreatments) {
    summaryBillId.textContent = billId;
    summaryPatientName.textContent = patient.name;
    summaryAdmissionId.textContent = admission.id;
    summaryAdmissionDate.textContent = admission.admissionDate;
    summaryDischargeDate.textContent =
      admission.dischargeDate === "" ? "-" : admission.dischargeDate;

    billTreatmentSummaryBody.innerHTML = "";

    let totalAmount = 0;

    //creating table row for each treatment related to the entered admission Id
    relatedTreatments.forEach((treatment) => {
      const matchedDoctor = doctors.find(
        (doctor) => doctor.id === treatment.doctorId,
      );

      const doctorName = matchedDoctor
        ? matchedDoctor.name
        : treatment.doctorId;

      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${treatment.name}</td>
        <td>${treatment.treatmentDate}</td>
        <td>${doctorName}</td>
        <td>${treatment.cost.toFixed(2)}</td>
      `;

      billTreatmentSummaryBody.appendChild(row);
      totalAmount += treatment.cost;
    });
    const finalAmount =
      totalAmount - Number(summaryInsuranceAmount.textContent);
    document.getElementById("summaryFinalAmount").textContent =
      finalAmount.toFixed(2);
    summaryTotalAmount.textContent = totalAmount.toFixed(2);
    summaryInsuranceAmount.textContent = "0.00";
  }

  //function to generate bill details from form and display it
  billForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const enteredAdmissionId = billAdmissionId.value.trim().toUpperCase();
    const admissionIdPattern = /^ADM[0-9]{3}$/;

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

    //checking if entered admission Id exists
    const matchedAdmission = admissions.find(
      (admission) => admission.id === enteredAdmissionId,
    );

    if (!matchedAdmission) {
      // alert("Entered Admission ID does not exist");
      Toastify({
        text: "Entered Admission ID does not exist",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return;
    }

    //checking if patient record exists for the matched admission
    const matchedPatient = patients.find(
      (patient) => patient.id === matchedAdmission.patientId,
    );
    // Prevent bill before discharge
    if (!matchedAdmission.dischargeDate) {
      Toastify({
        text: "Bill can only be generated after patient discharge",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return;
    }

    if (!matchedPatient) {
      // alert("Patient record not found for this admission");
      Toastify({
        text: "Patient record not found for this admission",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return;
    }

    //filtering treatments related to entered admission Id
    const relatedTreatments = treatments.filter(
      (treatment) => treatment.admissionId === enteredAdmissionId,
    );

    if (relatedTreatments.length === 0) {
      // alert("No treatments found for this Admission ID");
      Toastify({
        text: "No treatments found for this Admission ID",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      clearBillSummary();
      return;
    }

    const newBillId = generateBillId();
    const generatedDate =
      matchedAdmission.dischargeDate === ""
        ? new Date().toISOString().split("T")[0]
        : matchedAdmission.dischargeDate;

    const totalAmount = relatedTreatments.reduce(
      (sum, treatment) => sum + treatment.cost,
      0,
    );

    fillBillSummary(
      newBillId,
      matchedAdmission,
      matchedPatient,
      relatedTreatments,
    );

    //checking whether bill already exists for the same admission Id
    const alreadyExists = bills.some(
      (bill) => bill.admissionId === enteredAdmissionId,
    );

    const existingBill = bills.find(
      (bill) => bill.admissionId === enteredAdmissionId,
    );

    if (existingBill) {
      Toastify({
        text: "Bill already exists for this Admission ID",
        duration: 3000,
        backgroundColor: "orange",
      }).showToast();

      viewBill(existingBill.id);
      return;
    }

    // create new bill
    bills.push({
      id: newBillId,
      admissionId: matchedAdmission.id,
      patientId: matchedPatient.id,
      patientName: matchedPatient.name,
      totalAmount: totalAmount,
      insurancePaidAmount: 0.0,
      generatedDate: generatedDate,
    });

    setBills(bills);
    renderBillRecords();
  });

  window.viewBill = function (billId) {
    const bills = getBills();
    const admissions = getAdmissions();
    const patients = getPatients();
    const treatments = getTreatments();
    const doctors = getDoctors();

    const bill = bills.find((b) => b.id === billId);
    if (!bill) return;

    // get admission
    const admission = admissions.find((a) => a.id === bill.admissionId);

    // get patient
    const patient = patients.find((p) => p.id === bill.patientId);

    // get treatments
    const relatedTreatments = treatments.filter(
      (t) => t.admissionId === bill.admissionId,
    );

    // fill all details

    summaryBillId.textContent = bill.id;
    summaryPatientName.textContent = patient ? patient.name : "-";
    summaryAdmissionId.textContent = bill.admissionId;
    summaryAdmissionDate.textContent = admission
      ? admission.admissionDate
      : "-";
    summaryDischargeDate.textContent =
      admission && admission.dischargeDate ? admission.dischargeDate : "-";

    // clear old table
    billTreatmentSummaryBody.innerHTML = "";

    let totalAmount = 0;

    relatedTreatments.forEach((t) => {
      const doctor = doctors.find((d) => d.id === t.doctorId);
      const doctorName = doctor ? doctor.name : t.doctorId;

      const row = document.createElement("tr");

      row.innerHTML = `
      <td>${t.name}</td>
      <td>${t.treatmentDate}</td>
      <td>${doctorName}</td>
      <td>${t.cost.toFixed(2)}</td>
      `;

      billTreatmentSummaryBody.appendChild(row);

      totalAmount += t.cost;
    });

    // set amounts
    summaryTotalAmount.textContent = bill.totalAmount.toFixed(2);
    summaryInsuranceAmount.textContent = (
      bill.insurancePaidAmount || 0
    ).toFixed(2);

    const finalAmount = bill.totalAmount - (bill.insurancePaidAmount || 0);

    document.getElementById("summaryFinalAmount").textContent =
      finalAmount.toFixed(2);

    // scroll to summary
    document.querySelector(".bill-summary").scrollIntoView({
      behavior: "smooth",
    });
  };

  //Event listener for search input in billing records table
  searchBill.addEventListener("input", renderBillRecords);

  //Event listener to print bill summary when print button is clicked
  printBillBtn.addEventListener("click", () => {
    const original = document.querySelector(".bill-summary");

    // Clone full section
    const clone = original.cloneNode(true);

    // Remove buttons safely
    clone.querySelectorAll("button").forEach((btn) => btn.remove());

    const printWindow = window.open("", "", "width=900,height=700");

    printWindow.document.write(`
      <html>
        <head>
          <title>Bill</title>
          <style>
            body { font-family: Arial; padding: 20px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ccc; padding: 8px; }
            h2 { text-align: center; }
          </style>
        </head>
        <body>
        <h1 style="text-align:center;">MediFlow</h1>
          ${clone.innerHTML}
        </body>
      </html>
    `);

    printWindow.document.close();

    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
  });

  //Event listener for download button
  downloadBillBtn.addEventListener("click", () => {
    const original = document.querySelector(".bill-summary");

    if (!original || summaryBillId.textContent === "-") {
      Toastify({
        text: "Generate bill first",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();
      return;
    }

    // Clone and clean
    const clone = original.cloneNode(true);

    // Remove buttons
    clone.querySelectorAll("button").forEach((btn) => btn.remove());

    const heading = document.createElement("h1");
    heading.textContent = "MediFlow";
    heading.style.textAlign = "center";
    heading.style.marginBottom = "20px";

    // Wrap in simple container
    const wrapper = document.createElement("div");
    wrapper.style.padding = "20px";
    wrapper.style.background = "white";

    wrapper.appendChild(heading);
    wrapper.appendChild(clone);

    document.body.appendChild(wrapper); // attach temporarily

    const opt = {
      margin: 0.5,
      filename: "Bill_Summary.pdf",
      image: { type: "jpeg", quality: 1 },
      html2canvas: {
        scale: 2,
        scrollY: 0,
      },
      jsPDF: {
        unit: "in",
        format: "a4",
        orientation: "portrait",
      },
    };

    html2pdf()
      .set(opt)
      .from(wrapper)
      .save()
      .then(() => {
        document.body.removeChild(wrapper); // cleanup
      });
  });

  const raiseClaimBtn = document.getElementById("raiseClaimBtn");

  raiseClaimBtn.addEventListener("click", () => {
    const billId = summaryBillId.textContent;

    if (billId === "-") {
      Toastify({
        text: "Generate bill first",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();
      return;
    }

    // store billId temporarily
    localStorage.setItem("selectedBillId", billId);

    // redirect
    window.location.href = "insurance_claims.html";
  });

  clearBillSummary();
  renderBillRecords();
}

//billing page  script ends..
