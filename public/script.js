// Load navbar into all pages
$(document).ready(function () {
  $('#navbar').load('navbar.html');

  // Member 1: Add Patient
  $('#addPatientForm').submit(function (e) {
    e.preventDefault();
    const formData = $(this).serializeArray();
    const data = {};
    formData.forEach(item => {
      if (["MedicalConditions", "Medications", "Allergies"].includes(item.name)) {
        data[item.name] = item.value.split(',').map(s => s.trim());
      } else {
        data[item.name] = item.value;
      }
    });

    $.ajax({
      url: '/api/patients/add',
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify(data),
      success: () => {
        alert('✅ Patient added successfully!');
        $('#addPatientForm')[0].reset();
      },
      error: () => alert('❌ Error adding patient.')
    });
  });

  // Member 1: Load Patients
  $('#loadPatients').click(() => {
    $.get('/api/patients/all', data => {
      $('#patientList').empty();
      data.forEach(p => {
        $('#patientList').append(`<li class="list-group-item">${p.PID}: ${p.FirstName} ${p.LastName}</li>`);
      });
    });
  });
});

// Member 2: Search Results Renderer
function displaySearchResult(res) {
  // Handle null, empty array, or empty object
  if (!res || res === null || res.length === 0 || (typeof res === 'object' && !Array.isArray(res) && Object.keys(res).length === 0)) {
    $('#searchResult').html('<div class="text-danger">❌ No matching patients found.</div>');
    return;
  }

  const patients = Array.isArray(res) ? res : [res];
  let html = '';
  patients.forEach(p => {
    if (!p || typeof p !== 'object') return; // skip nulls or invalid entries
    html += `
      <div class="card mb-3">
        <div class="card-body">
          <h5 class="card-title">${p.FirstName} ${p.LastName} (${p.PID})</h5>
          <p class="card-text"><strong>Email:</strong> ${p.Email}</p>
          <p class="card-text"><strong>City:</strong> ${p.NearCity}</p>
          <p class="card-text"><strong>Doctor:</strong> ${p.Doctor}</p>
          <p class="card-text"><strong>Guardian:</strong> ${p.Guardian}</p>
          <p class="card-text"><strong>Conditions:</strong> ${p.MedicalConditions?.join(', ')}</p>
          <p class="card-text"><strong>Medications:</strong> ${p.Medications?.join(', ')}</p>
          <p class="card-text"><strong>Allergies:</strong> ${p.Allergies?.join(', ')}</p>
          <p class="card-text"><strong>Status:</strong> ${p.Status}</p>
          <p class="card-text"><strong>Last Visit:</strong> ${p.LastVisitDate}</p>
        </div>
      </div>`;
  });

  $('#searchResult').html(html);
}


// Member 2: Search Functions
function searchByPID() {
  const pid = $('#searchPID').val();
  $.ajax({
  url: `/api/patients/find/pid/${pid}`,
  method: 'GET',
  success: displaySearchResult,
  error: () => {
    $('#searchResult').html('<div class="text-danger">❌ No matching patients found.</div>');
  }
});
}
function searchByFirst() {
  const val = $('#searchFirst').val();
  $.get(`/api/patients/find/first/${val}`, displaySearchResult);
}
function searchByLast() {
  const val = $('#searchLast').val();
  $.get(`/api/patients/find/last/${val}`, displaySearchResult);
}
function searchByEmail() {
  const val = $('#searchEmail').val();
  $.get(`/api/patients/find/email/${val}`, displaySearchResult);
}
function searchByCity() {
  const val = $('#searchCity').val();
  $.get(`/api/patients/find/city/${val}`, displaySearchResult);
}
function searchByDoctor() {
  const val = $('#searchDoctor').val();
  $.get(`/api/patients/find/doctor/${val}`, displaySearchResult);
}

function searchByGuardian() {
  const val = $('#searchGuardian').val();
  $.get(`/api/patients/find/guardian/${val}`, displaySearchResult);
}

function searchByStatus() {
  const val = $('#searchStatus').val();
  $.get(`/api/patients/find/status/${val}`, displaySearchResult);
}

const form = document.getElementById('patientForm');
const patientList = document.getElementById('patientList');
const apiUrl = 'http://localhost:3000/api/patients'; // Update with your backend URL

// Fetch and display patients
async function fetchPatients() {
    const response = await fetch(apiUrl);
    const patients = await response.json();

    patientList.innerHTML = patients.map(patient => `
        <div class="patient">
            <h3>${patient.name}</h3>
            <p>Age: ${patient.age}</p>
            <p>Gender: ${patient.gender}</p>
            <p>Contact: ${patient.contact}</p>
            <p>Diagnosis: ${patient.diagnosis}</p>
            <button onclick="deletePatient('${patient._id}')">Delete</button>
        </div>
    `).join('');
}

// Add new patient
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const newPatient = {
        name: form.name.value,
        age: form.age.value,
        gender: form.gender.value,
        contact: form.contact.value,
        diagnosis: form.diagnosis.value,
    };

    await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPatient),
    });

    form.reset();
    fetchPatients();
});

// Delete patient
async function deletePatient(id) {
    await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
    fetchPatients();
}

// Initial fetch
fetchPatients();
