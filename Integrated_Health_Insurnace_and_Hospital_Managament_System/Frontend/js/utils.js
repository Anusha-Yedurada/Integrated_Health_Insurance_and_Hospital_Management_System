//helper functions
export function getPatients() {
  let data = localStorage.getItem("patients");
  return data ? JSON.parse(data) : [];
}

export function setPatients(patients) {
  localStorage.setItem("patients", JSON.stringify(patients));
}

export function getDoctors() {
  let data = localStorage.getItem("doctors");
  return data ? JSON.parse(data) : [];
}

export function setDoctors(doctors) {
  localStorage.setItem("doctors", JSON.stringify(doctors));
}

export function getAdmissions() {
  let data = localStorage.getItem("admissions");
  return data ? JSON.parse(data) : [];
}

export function setAdmissions(admissions) {
  localStorage.setItem("admissions", JSON.stringify(admissions));
}

export function getTreatments() {
  let data = localStorage.getItem("treatments");
  return data ? JSON.parse(data) : [];
}

export function setTreatments(treatments) {
  localStorage.setItem("treatments", JSON.stringify(treatments));
}

export function getBills() {
  let data = localStorage.getItem("bills");
  return data ? JSON.parse(data) : [];
}

export function setBills(bills) {
  localStorage.setItem("bills", JSON.stringify(bills));
}

export function getInsuranceCompanyData() {
  let data = localStorage.getItem("insuranceCompanyData");
  return data ? JSON.parse(data) : [];
}

export function setInsuranceCompanyData(insuranceCompanyData) {
  localStorage.setItem(
    "insuranceCompanyData",
    JSON.stringify(insuranceCompanyData),
  );
}

export function getPolicies() {
  let data = localStorage.getItem("policies");
  return data ? JSON.parse(data) : [];
}

export function setPolicies(policies) {
  localStorage.setItem("policies", JSON.stringify(policies));
}

export function getClaims() {
  let data = localStorage.getItem("claims");
  return data ? JSON.parse(data) : [];
}

export function setClaims(claims) {
  localStorage.setItem("claims", JSON.stringify(claims));
}