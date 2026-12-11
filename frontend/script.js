
const API_URL = "http://localhost:5000/api";

let authToken = "";
let allLeads = [];

// HTML elements
const loginPage = document.getElementById("loginPage");
const dashboardPage = document.getElementById("dashboardPage");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const leadForm = document.getElementById("leadForm");
const leadsTableBody = document.getElementById("leadsTableBody");

// Login
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (!response.ok) {
            loginMessage.textContent = data.message || "Login failed.";
            loginMessage.style.color = "red";
            return;
        }

        authToken = data.token;

        loginPage.classList.add("hidden");
        dashboardPage.classList.remove("hidden");

        loginForm.reset();
        loginMessage.textContent = "";

        await loadLeads();

    } catch (error) {
        loginMessage.textContent = "Cannot connect to the server.";
        loginMessage.style.color = "red";
        console.error(error);
    }
});

// Common API request
async function apiRequest(endpoint, options = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${authToken}`,
            ...options.headers
        }
    });

    const data = await response.json();

    if (response.status === 401) {
        logout();
        throw new Error("Session expired. Please login again.");
    }

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
    }

    return data;
}

// Load leads
async function loadLeads() {
    try {
        allLeads = await apiRequest("/leads");
        updateDashboard();
        displayLeads(allLeads);
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// Update dashboard statistics
function updateDashboard() {
    document.getElementById("totalLeads").textContent = allLeads.length;

    document.getElementById("newLeads").textContent =
        allLeads.filter(lead => lead.status === "New").length;

    document.getElementById("contactedLeads").textContent =
        allLeads.filter(lead => lead.status === "Contacted").length;

    document.getElementById("convertedLeads").textContent =
        allLeads.filter(lead => lead.status === "Converted").length;
}

// Prevent HTML injection when displaying user-entered values
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Display leads in table

function displayLeads(leads) {
    if (leads.length === 0) {
        leadsTableBody.innerHTML = `
            <tr>
                <td colspan="7">No leads available yet.</td>
            </tr>
        `;
        return;
    }

    leadsTableBody.innerHTML = leads.map(lead => {
        const followUp = lead.followUpDate
            ? new Date(lead.followUpDate).toLocaleDateString("en-IN")
            : "Not scheduled";

        return `
            <tr>
                <td>${escapeHTML(lead.name)}</td>
                <td>${escapeHTML(lead.email)}</td>
                <td>${escapeHTML(lead.source || "Website")}</td>
                <td>${escapeHTML(lead.notes || "No notes")}</td>
                <td>${followUp}</td>
                <td>
                    <select onchange="updateLeadStatus('${escapeHTML(lead._id)}', this.value)">
                        <option value="New" ${lead.status === "New" ? "selected" : ""}>New</option>
                        <option value="Contacted" ${lead.status === "Contacted" ? "selected" : ""}>Contacted</option>
                        <option value="Converted" ${lead.status === "Converted" ? "selected" : ""}>Converted</option>
                    </select>
                </td>
                <td>
                    <button class="delete-btn" onclick="deleteLead('${escapeHTML(lead._id)}')">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}


// Show add lead form
document.getElementById("showFormBtn").addEventListener("click", () => {
    leadForm.classList.remove("hidden");
});

// Cancel add lead form
document.getElementById("cancelFormBtn").addEventListener("click", () => {
    leadForm.classList.add("hidden");
    leadForm.reset();
});

// Add new lead

leadForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const lead = {
        name: document.getElementById("leadName").value.trim(),
        email: document.getElementById("leadEmail").value.trim(),
        phone: document.getElementById("leadPhone").value.trim(),
        source: document.getElementById("leadSource").value.trim() || "Website",
        notes: document.getElementById("leadNotes").value.trim(),
        followUpDate: document.getElementById("followUpDate").value || null
    };

    try {
        await apiRequest("/leads", {
            method: "POST",
            body: JSON.stringify(lead)
        });

        leadForm.reset();
        leadForm.classList.add("hidden");

        await loadLeads();

        alert("Lead added successfully!");

    } catch (error) {
        alert(error.message);
    }
});


// Update lead status
async function updateLeadStatus(id, status) {
    try {
        await apiRequest(`/leads/${id}/status`, {
            method: "PATCH",
            body: JSON.stringify({ status })
        });

        await loadLeads();

    } catch (error) {
        alert(error.message);
        await loadLeads();
    }
}

// Delete lead
async function deleteLead(id) {
    const confirmDelete = confirm("Are you sure you want to delete this lead?");

    if (!confirmDelete) return;

    try {
        await apiRequest(`/leads/${id}`, {
            method: "DELETE"
        });

        await loadLeads();

        alert("Lead deleted successfully!");

    } catch (error) {
        alert(error.message);
    }
}

// Search leads
document.getElementById("searchInput").addEventListener("input", (event) => {
    const searchValue = event.target.value.toLowerCase();

    const filteredLeads = allLeads.filter(lead =>
        lead.name.toLowerCase().includes(searchValue) ||
        lead.email.toLowerCase().includes(searchValue)
    );

    displayLeads(filteredLeads);
});

// Logout
function logout() {
    authToken = "";
    allLeads = [];

    dashboardPage.classList.add("hidden");
    loginPage.classList.remove("hidden");

    loginForm.reset();
    leadForm.reset();
    leadForm.classList.add("hidden");

    document.getElementById("searchInput").value = "";
    loginMessage.textContent = "";
}

document.getElementById("logoutBtn").addEventListener("click", logout);
