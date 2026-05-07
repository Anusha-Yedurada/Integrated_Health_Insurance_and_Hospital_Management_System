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

let tabs = document.querySelectorAll(".tab");
let contents = document.querySelectorAll(".tab-content");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    contents.forEach((c) => c.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

//insurance page  script begins..
if (document.getElementById("insuranceCompanyContainer")) {
  //creating variables for each html element using element Id
  const insuranceCompanySearch = document.getElementById(
    "insuranceCompanySearch",
  );
  const policySearch = document.getElementById("policySearch");
  const claimSearch = document.getElementById("claimSearch");

  const insuranceCompanyModal = document.getElementById(
    "insuranceCompanyModal",
  );
  const policyModal = document.getElementById("policyModal");
  const claimModal = document.getElementById("claimModal");

  const addInsuranceCompanyBtn = document.getElementById(
    "addInsuranceCompanyBtn",
  );
  const addPolicyBtn = document.getElementById("addPolicyBtn");
  const addClaimBtn = document.getElementById("addClaimBtn");

  const closeInsuranceCompanyModal = document.getElementById(
    "closeInsuranceCompanyModal",
  );
  const closePolicyModal = document.getElementById("closePolicyModal");
  const closeClaimModal = document.getElementById("closeClaimModal");

  const insuranceCompanyForm = document.getElementById("insuranceCompanyForm");
  const policyForm = document.getElementById("policyForm");
  const claimForm = document.getElementById("claimForm");

  const insuranceCompanyModalTitle = document.getElementById(
    "insuranceCompanyModalTitle",
  );
  const policyModalTitle = document.getElementById("policyModalTitle");
  const claimModalTitle = document.getElementById("claimModalTitle");

  const insuranceCompanyEditIndex = document.getElementById(
    "insuranceCompanyEditIndex",
  );
  const policyEditIndex = document.getElementById("policyEditIndex");
  const claimEditIndex = document.getElementById("claimEditIndex");

  const insuranceCompanyName = document.getElementById("insuranceCompanyName");
  const insuranceCompanyAddress = document.getElementById(
    "insuranceCompanyAddress",
  );
  const insuranceCompanyEmail = document.getElementById(
    "insuranceCompanyEmail",
  );
  const insuranceCompanyPhone = document.getElementById(
    "insuranceCompanyPhone",
  );

  const policyPatientId = document.getElementById("policyPatientId");
  const policyCompanyId = document.getElementById("policyCompanyId");
  const policyStartDate = document.getElementById("policyStartDate");
  const policyEndDate = document.getElementById("policyEndDate");
  const policyStatus = document.getElementById("policyStatus");
  const policyCoverageAmount = document.getElementById("policyCoverageAmount");

  const claimBillId = document.getElementById("claimBillId");
  const claimPolicyId = document.getElementById("claimPolicyId");
  const claimAmount = document.getElementById("claimAmount");

  const insuranceCompanyTableBody = document.getElementById(
    "insuranceCompanyTableBody",
  );
  const policyTableBody = document.getElementById("policyTableBody");
  const claimTableBody = document.getElementById("claimTableBody");

  let container = document.getElementById("insuranceCompanyContainer");
  let leftBtn = document.getElementById("scrollLeft");
  let rightBtn = document.getElementById("scrollRight");

  let cardWidth;

  // function to handle card width in companies tab
  function updateCardWidth() {
    let card = document.querySelector(".company-card");
    if (card) {
      cardWidth = card.offsetWidth + 20; // include gap
    }
  }

  window.addEventListener("load", updateCardWidth);
  window.addEventListener("resize", updateCardWidth);

  // event listeners to implement horizontal scrolling logic

  rightBtn.addEventListener("click", () => {
    container.scrollBy({
      left: cardWidth,
      behavior: "smooth",
    });
  });

  leftBtn.addEventListener("click", () => {
    container.scrollBy({
      left: -cardWidth,
      behavior: "smooth",
    });
  });

  //function to generate insurance company Id automatically in this format:INS001-INS999
  function generateInsuranceCompanyId() {
    const nextNumber = insuranceCompanyData.length + 1;
    return "INS" + String(nextNumber).padStart(3, "0");
  }

  //function to generate policy Id automatically in this format:POL001-POL999
  function generatePolicyId() {
    const nextNumber = policyData.length + 1;
    return "POL" + String(nextNumber).padStart(3, "0");
  }

  //function to generate claim Id automatically in this format:CLM001-CLM999
  function generateClaimId() {
    const nextNumber = claimData.length + 1;
    return "CLM" + String(nextNumber).padStart(3, "0");
  }

  //function to update insurance company card values dynamically
  function updateInsuranceCompanyStats() {
    document.getElementById("insuranceCompanyCount").textContent =
      insuranceCompanyData.length;
  }

  //function to update policy card values dynamically
  function updatePolicyStats() {
    document.getElementById("policyCount").textContent = policyData.length;
    document.getElementById("activePolicyCount").textContent =
      policyData.filter((policy) => policy.status === "active").length;
    document.getElementById("expiredPolicyCount").textContent =
      policyData.filter((policy) => policy.status === "expired").length;
  }

  //function to update claim card values dynamically
  function updateClaimStats() {
    document.getElementById("claimCount").textContent = claimData.length;
    document.getElementById("approvedClaimCount").textContent =
      claimData.filter(
        (claim) => claim.status.toLowerCase() === "approved",
      ).length;
    document.getElementById("pendingClaimCount").textContent = claimData.filter(
      (claim) => claim.status.toLowerCase() === "pending",
    ).length;
  }

  //function to render data on insurance company section
  function renderInsuranceCompanies() {
    let insuranceCompanyData = getInsuranceCompanyData();
    const searchValue = insuranceCompanySearch.value.toLowerCase();

    const container = document.getElementById("insuranceCompanyContainer");
    container.innerHTML = "";

    const filteredCompanies = insuranceCompanyData.filter(
      (company) =>
        company.companyId.toLowerCase().includes(searchValue) ||
        company.companyName.toLowerCase().includes(searchValue),
    );

    filteredCompanies.forEach((company) => {
      const card = document.createElement("div");
      card.className = "company-card";

      card.innerHTML = `
      <h3>${company.companyName}</h3>

      <p><i class="bi bi-building"></i> ${company.companyId}</p>
      <p><i class="bi bi-geo-alt"></i> ${company.address}</p>
      <p><i class="bi bi-envelope"></i> ${company.email}</p>
      <p><i class="bi bi-telephone"></i> ${company.phone}</p>

      <div class="card-actions">
        <button class="action-btn" onclick="editInsuranceCompany('${company.companyId}')">Edit</button>
        <button class="action-btn" onclick="deleteInsuranceCompany('${company.companyId}')">Delete</button>
      </div>
    `;

      container.appendChild(card);
    });

    updateInsuranceCompanyStats();
  }

  //function to render table data on policy section
  function renderPolicies() {
    let policyData = getPolicies();
    const searchValue = policySearch.value.toLowerCase();
    policyTableBody.innerHTML = "";

    //arrow function with filter array method to filter policy records based on search value
    const filteredPolicies = policyData.filter(
      (policy) =>
        policy.policyId.toLowerCase().includes(searchValue) ||
        policy.patientId.toLowerCase().includes(searchValue) ||
        policy.companyId.toLowerCase().includes(searchValue),
    );

    //creating table row for each filtered policy record
    filteredPolicies.forEach((policy) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${policy.policyId}</td>
        <td>${policy.patientId}</td>
        <td>${policy.companyId}</td>
        <td>${policy.startDate}</td>
        <td>${policy.endDate}</td>
        <td>${policy.status}</td>
        <td>₹${policy.coverageAmount.toFixed(2)}</td>
        <td>
          <button class="action-btn" onclick="editPolicy('${policy.policyId}')">Edit</button>
          <button class="action-btn" onclick="deletePolicy('${policy.policyId}')">Delete</button>
        </td>
      `;
      policyTableBody.appendChild(row);
    });

    updatePolicyStats();
  }

  //function to render table data on claim section
  function renderClaims() {
    let claimData = getClaims();
    const searchValue = claimSearch.value.toLowerCase();
    claimTableBody.innerHTML = "";

    //arrow function with filter array method to filter claim records based on search value
    const filteredClaims = claimData.filter(
      (claim) =>
        claim.claimId.toLowerCase().includes(searchValue) ||
        claim.billId.toLowerCase().includes(searchValue) ||
        claim.policyId.toLowerCase().includes(searchValue),
    );

    //creating table row for each filtered claim record
    filteredClaims.forEach((claim) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${claim.claimId}</td>
        <td>${claim.billId}</td>
        <td>${claim.policyId}</td>
        <td>${claim.claimDate}</td>
        <td>₹${claim.claimAmount.toFixed(2)}</td>
        <td>${claim.status}</td>
        <td>
          <button class="action-btn" onclick="editClaim('${claim.claimId}')">Edit</button>
          <button class="action-btn" onclick="deleteClaim('${claim.claimId}')">Delete</button>
        </td>
      `;
      claimTableBody.appendChild(row);
    });

    updateClaimStats();
  }

  //Event listener to open add-insurance-company modal when button is clicked
  addInsuranceCompanyBtn.addEventListener("click", function () {
    insuranceCompanyForm.reset();
    insuranceCompanyEditIndex.value = "";
    insuranceCompanyModalTitle.textContent = "Add Insurance Company";
    insuranceCompanyModal.style.display = "flex";
  });

  //Event listener to open add-policy modal when button is clicked
  addPolicyBtn.addEventListener("click", function () {
    policyForm.reset();
    policyEditIndex.value = "";
    policyModalTitle.textContent = "Add Policy";
    policyModal.style.display = "flex";
  });

  //Event listener to open raise-claim modal when button is clicked
  addClaimBtn.addEventListener("click", function () {
    claimForm.reset();
    claimEditIndex.value = "";
    claimModalTitle.textContent = "Raise Claim";
    claimModal.style.display = "flex";
  });

  //Event listener to close insurance company modal when button is clicked
  closeInsuranceCompanyModal.addEventListener("click", function () {
    insuranceCompanyModal.style.display = "none";
  });

  //Event listener to close policy modal when button is clicked
  closePolicyModal.addEventListener("click", function () {
    policyModal.style.display = "none";
  });

  //Event listener to close claim modal when button is clicked
  closeClaimModal.addEventListener("click", function () {
    claimModal.style.display = "none";
  });

  //event listener to close modal when clicked anywhere outside the modal while it is open
  window.addEventListener("click", function (event) {
    if (event.target === insuranceCompanyModal) {
      insuranceCompanyModal.style.display = "none";
    }
    if (event.target === policyModal) {
      policyModal.style.display = "none";
    }
    if (event.target === claimModal) {
      claimModal.style.display = "none";
    }
  });

  //function to create data object from insurance company form and save it
  insuranceCompanyForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const companyObject = {
      companyId:
        insuranceCompanyEditIndex.value === ""
          ? generateInsuranceCompanyId()
          : insuranceCompanyData[insuranceCompanyEditIndex.value].companyId,
      companyName: insuranceCompanyName.value.trim(),
      address: insuranceCompanyAddress.value.trim(),
      email: insuranceCompanyEmail.value.trim(),
      phone: insuranceCompanyPhone.value.trim(),
    };

    if (insuranceCompanyEditIndex.value === "") {
      insuranceCompanyData.push(companyObject);
    } else {
      insuranceCompanyData[insuranceCompanyEditIndex.value] = companyObject;
    }
    setInsuranceCompanyData(insuranceCompanyData);

    insuranceCompanyModal.style.display = "none";
    renderInsuranceCompanies();
  });

  //function to create data object from policy form and save it
  policyForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const enteredPatientId = policyPatientId.value.trim().toUpperCase();
    const enteredCompanyId = policyCompanyId.value.trim().toUpperCase();

    //checking if patient Id exists
    const patientExists = patients.some(
      (patient) => patient.id === enteredPatientId,
    );
    if (!patientExists) {
      // alert("Patient ID does not exist");
      Toastify({
        text: "Patient ID does not exist",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();

      return;
    }

    //checking if company Id exists
    const companyExists = insuranceCompanyData.some(
      (company) => company.companyId === enteredCompanyId,
    );
    if (!companyExists) {
      // alert("Company ID does not exist");
      Toastify({
        text: "Company ID does not exist",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();
      return;
    }

    //checking policy end date should not be earlier than start date
    if (policyEndDate.value < policyStartDate.value) {
      // alert("End date cannot be earlier than start date");
      Toastify({
        text: "End date cannot be earlier than start date",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();
      return;
    }

    const policyObject = {
      policyId:
        policyEditIndex.value === ""
          ? generatePolicyId()
          : policyData[policyEditIndex.value].policyId,
      patientId: enteredPatientId,
      companyId: enteredCompanyId,
      startDate: policyStartDate.value,
      endDate: policyEndDate.value,
      status: policyStatus.value,
      coverageAmount: Number(policyCoverageAmount.value),
    };

    if (policyEditIndex.value === "") {
      policyData.push(policyObject);
    } else {
      policyData[policyEditIndex.value] = policyObject;
    }
    setPolicies(policyData);

    policyModal.style.display = "none";
    renderPolicies();
    updateInsuranceCompanyStats();
  });

  //function to create data object from claim form and save it
  claimForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const enteredBillId = claimBillId.value.trim().toUpperCase();
    const enteredPolicyId = claimPolicyId.value.trim().toUpperCase();

    //checking if bill Id exists
    const billExists = bills.some((bill) => bill.id === enteredBillId);
    if (!billExists) {
      // alert("Bill ID does not exist");
      Toastify({
        text: "Bill ID does not exist",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();
      return;
    }

    //checking if policy Id exists
    const policyExists = policyData.some(
      (policy) => policy.policyId === enteredPolicyId,
    );
    if (!policyExists) {
      // alert("Policy ID does not exist");
      Toastify({
        text: "Policy ID does not exist",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();
      return;
    }
    // Prevent duplicate claims for same bill
    const alreadyClaimed = claimData.some(
      (claim) => claim.billId === enteredBillId,
    );

    if (alreadyClaimed && claimEditIndex.value === "") {
      Toastify({
        text: "Claim already exists for this bill",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();
      return;
    }

    const currentBill = bills.find((b) => b.id === enteredBillId);

    if (currentBill && Number(claimAmount.value) > currentBill.totalAmount) {
      Toastify({
        text: "Claim amount cannot exceed bill amount",
        duration: 3000,
        backgroundColor: "red",
      }).showToast();
      return;
    }
    const claimObject = {
      claimId:
        claimEditIndex.value === ""
          ? generateClaimId()
          : claimData[claimEditIndex.value].claimId,
      billId: enteredBillId,
      policyId: enteredPolicyId,
      claimDate:
        claimEditIndex.value === ""
          ? new Date().toISOString().split("T")[0]
          : claimData[claimEditIndex.value].claimDate,
      claimAmount: Number(claimAmount.value),
      status:
        claimEditIndex.value === ""
          ? "Pending"
          : claimData[claimEditIndex.value].status, // default claim status set as pending
    };

    if (claimEditIndex.value === "") {
      claimData.push(claimObject);
    } else {
      claimData[claimEditIndex.value] = claimObject;
    }
    setClaims(claimData);

    // always check (edit or new)
    if (claimObject.status === "Approved") {
      let bills = getBills();

      const billIndex = bills.findIndex(
        (bill) => bill.id === claimObject.billId,
      );

      if (billIndex !== -1) {
        const policy = policyData.find(
          (p) => p.policyId === claimObject.policyId,
        );

        const coverage = policy ? policy.coverageAmount : 0;

        const claimAmount = claimObject.claimAmount;

        const approvedAmount = Math.min(claimAmount, coverage);

        bills[billIndex].insurancePaidAmount = approvedAmount;

        setBills(bills);
      }
    }

    claimModal.style.display = "none";

    renderClaims();
  });

  //function to edit existing insurance company data
  window.editInsuranceCompany = function (companyId) {
    const index = insuranceCompanyData.findIndex(
      (company) => company.companyId === companyId,
    );
    const company = insuranceCompanyData[index];

    insuranceCompanyEditIndex.value = index;
    insuranceCompanyName.value = company.companyName;
    insuranceCompanyAddress.value = company.address;
    insuranceCompanyEmail.value = company.email;
    insuranceCompanyPhone.value = company.phone;

    insuranceCompanyModalTitle.textContent = "Edit Insurance Company";
    insuranceCompanyModal.style.display = "flex";
  };

  //function to delete insurance company record
  window.deleteInsuranceCompany = function (companyId) {
    const index = insuranceCompanyData.findIndex(
      (company) => company.companyId === companyId,
    );

    if (confirm("Are you sure you want to delete this company?")) {
      insuranceCompanyData.splice(index, 1);
      setInsuranceCompanyData(insuranceCompanyData);
      renderInsuranceCompanies();
      updateInsuranceCompanyStats();
    }
  };

  //function to edit existing policy data
  window.editPolicy = function (policyId) {
    const index = policyData.findIndex(
      (policy) => policy.policyId === policyId,
    );
    const policy = policyData[index];

    policyEditIndex.value = index;
    policyPatientId.value = policy.patientId;
    policyCompanyId.value = policy.companyId;
    policyStartDate.value = policy.startDate;
    policyEndDate.value = policy.endDate;
    policyStatus.value = policy.status;
    policyCoverageAmount.value = policy.coverageAmount;

    policyModalTitle.textContent = "Edit Policy";
    policyModal.style.display = "flex";
  };

  //function to delete policy record
  window.deletePolicy = function (policyId) {
    const index = policyData.findIndex(
      (policy) => policy.policyId === policyId,
    );

    if (confirm("Are you sure you want to delete this policy?")) {
      policyData.splice(index, 1);
      setPolicies(policyData);
      renderPolicies();
      updateInsuranceCompanyStats();
    }
  };

  //function to edit existing claim data
  window.editClaim = function (claimId) {
    const index = claimData.findIndex((claim) => claim.claimId === claimId);
    const claim = claimData[index];

    claimEditIndex.value = index;
    claimBillId.value = claim.billId;
    claimPolicyId.value = claim.policyId;
    claimAmount.value = claim.claimAmount;

    claimModalTitle.textContent = "Edit Claim";
    claimModal.style.display = "flex";
  };

  //function to delete claim record
  window.deleteClaim = function (claimId) {
    const index = claimData.findIndex((claim) => claim.claimId === claimId);

    if (confirm("Are you sure you want to delete this claim?")) {
      const claimToDelete = claimData[index];

      //  reset corresponding bill when claim is deleted
      if (claimToDelete && claimToDelete.status === "Approved") {
        let updatedBills = getBills();

        const billIndex = updatedBills.findIndex(
          (bill) => bill.id === claimToDelete.billId,
        );

        if (billIndex !== -1) {
          updatedBills[billIndex].insurancePaidAmount = 0;

          //  IMPORTANT: SAVE
          setBills(updatedBills);

          console.log(
            "Bill updated after claim delete:",
            updatedBills[billIndex],
          );
        }
      }

      // delete claim
      claimData.splice(index, 1);
      setClaims(claimData);

      renderClaims();
    }
  };

  //Event listeners for search input in insurance company, policy and claim tables
  insuranceCompanySearch.addEventListener("input", renderInsuranceCompanies);
  policySearch.addEventListener("input", renderPolicies);
  claimSearch.addEventListener("input", renderClaims);

  // Auto open claim modal with bill ID
  const selectedBillId = localStorage.getItem("selectedBillId");

  const selectedBill = bills.find((b) => b.id === selectedBillId);

  if (selectedBill) {
    claimAmount.value = selectedBill.totalAmount;
  }
  if (selectedBillId) {
    claimModal.style.display = "flex";
    claimBillId.value = selectedBillId;

    // clear after use
    localStorage.removeItem("selectedBillId");
  }

  renderInsuranceCompanies();
  renderPolicies();
  renderClaims();
}
//insurance page  script ends..
