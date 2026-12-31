
// Hospital Management System

// Load saved records from localStorage
let patients = JSON.parse(localStorage.getItem("patients")) || [];
let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
let bills = JSON.parse(localStorage.getItem("bills")) || [];

// Save records
function saveData() {
    localStorage.setItem("patients", JSON.stringify(patients));
    localStorage.setItem("doctors", JSON.stringify(doctors));
    localStorage.setItem("appointments", JSON.stringify(appointments));
    localStorage.setItem("bills", JSON.stringify(bills));
}

// Show selected page

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
        page.classList.remove("hidden");
    });

    document.getElementById(pageId).classList.add("active");
}

// Update Dashboard
function updateDashboard() {
    document.getElementById("patientCount").innerText = patients.length;
    document.getElementById("doctorCount").innerText = doctors.length;
    document.getElementById("appointmentCount").innerText = appointments.length;
}

// Display list safely
function displayList(elementId, records, getText) {
    const list = document.getElementById(elementId);
    list.innerHTML = "";

    records.forEach((record, index) => {
        const li = document.createElement("li");
        li.textContent = (index + 1) + ". " + getText(record);
        list.appendChild(li);
    });
}

// Add Patient

function addPatient(event) {
    event.preventDefault();

    const name = document.getElementById("patientName").value;
    const age = document.getElementById("patientAge").value;
    const gender = document.getElementById("patientGender").value;
    const phone = document.getElementById("patientPhone").value;

    patients.push({
        name: name,
        age: age,
        gender: gender,
        phone: phone
    });

    saveData();
    displayPatients();
    updateDashboard();

    event.target.reset();

    alert("Patient registered successfully!");
}

// Display Patients

function displayPatients() {
    displayList("patientList", patients, patient =>
        `Patient: ${patient.name} | Age: ${patient.age} | Gender: ${patient.gender || "Not specified"} | Phone: ${patient.phone}`
    );
}

// Add Doctor
function addDoctor(event) {
    event.preventDefault();

    const name = document.getElementById("doctorName").value;
    const specialization = document.getElementById("specialization").value;

    doctors.push({ name, specialization });

    saveData();
    displayDoctors();
    updateDashboard();

    event.target.reset();
}

// Display Doctors
function displayDoctors() {
    displayList("doctorList", doctors, doctor =>
        `Dr. ${doctor.name} - ${doctor.specialization}`
    );
}

// Add Appointment
function addAppointment(event) {
    event.preventDefault();

    const patient = document.getElementById("appointmentPatient").value;
    const doctor = document.getElementById("appointmentDoctor").value;
    const date = document.getElementById("appointmentDate").value;

    appointments.push({ patient, doctor, date });

    saveData();
    displayAppointments();
    updateDashboard();

    event.target.reset();
}

// Display Appointments
function displayAppointments() {
    displayList("appointmentList", appointments, appointment =>
        `Patient: ${appointment.patient} - Doctor: ${appointment.doctor} - Date: ${appointment.date}`
    );
}

// Add Bill
function addBill(event) {
    event.preventDefault();

    const patient = document.getElementById("billPatient").value;
    const amount = document.getElementById("billAmount").value;

    bills.push({ patient, amount });

    saveData();
    displayBills();

    event.target.reset();
}

// Display Bills
function displayBills() {
    displayList("billingList", bills, bill =>
        `Patient: ${bill.patient} - Amount: Rs. ${bill.amount}`
    );
}

// Connect forms to JavaScript
document.getElementById("patientForm").addEventListener("submit", addPatient);
document.getElementById("doctorForm").addEventListener("submit", addDoctor);
document.getElementById("appointmentForm").addEventListener("submit", addAppointment);
document.getElementById("billingForm").addEventListener("submit", addBill);
// Load saved records when website opens
displayPatients();
displayDoctors();
displayAppointments();
displayBills();
updateDashboard();
