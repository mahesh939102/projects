// ==========================================
// Admission Form Loader
// ==========================================

let currentStep = 1;

// Step Titles
const stepTitles = {
    1: "Admission Details",
    2: "Contact Details",
    3: "Academic Details",
    4: "Parent Details",
    5: "Upload Documents",
    6: "Preview & Submit"
};

// ==========================================
// Load Step
// ==========================================
function loadStep(step) {

    fetch(`../components/step${step}.html`)
        .then(response => {

            if (!response.ok) {
                throw new Error("Unable to load step.");
            }

            return response.text();

        })

        .then(html => {

            document.getElementById("stepContainer").innerHTML = html;

            updateUI();

            restoreData();

            attachAutoSave();

            // Generate Preview only in Step 6
            if (step === 6) {

                generatePreview();

            }

        })

        .catch(error => {

            console.error(error);

            document.getElementById("stepContainer").innerHTML = `
                <div class="alert alert-danger">
                    Unable to load Step ${step}
                </div>
            `;

        });

}

// ==========================================
// Update Progress Bar & Heading
// ==========================================
function updateUI() {

    document.getElementById("stepTitle").innerHTML =
        stepTitles[currentStep];

    document.getElementById("stepText").innerHTML =
        `Step ${currentStep} of 6`;

    document.getElementById("progressBar").style.width =
        `${(currentStep / 6) * 100}%`;

    document.getElementById("previousBtn").disabled =
        currentStep === 1;

    if (currentStep === 6) {

        document.getElementById("nextBtn").innerHTML =
            "Submit";

    } else {

        document.getElementById("nextBtn").innerHTML =
            "Next →";

    }

}

// ==========================================
// Auto Save
// ==========================================
function attachAutoSave() {

    const fields = document.querySelectorAll(
        "input, select, textarea"
    );

    fields.forEach(field => {

        if (field.type === "file") return;

        const save = () => {

            saveField(field.id, field.value);

        };

        // Save while typing
        field.addEventListener("input", save);

        // Save when dropdown value changes
        field.addEventListener("change", save);

        // Save when user leaves the field
        field.addEventListener("blur", save);

    });

}

// ==========================================
// Restore Saved Data
// ==========================================
function restoreData() {

    const fields = document.querySelectorAll(
        "input, select, textarea"
    );

    fields.forEach(field => {

        if (field.type === "file") return;

        field.value = getField(field.id);

    });

    // Restore Student Photo

    const photo = localStorage.getItem("studentPhoto");

    if (
        photo &&
        document.getElementById("photoPreview")
    ) {

        document.getElementById("photoPreview").src =
            photo;

    }

}

// ==========================================
// Generate Preview
// ==========================================
function generatePreview() {

    const data = getFormData();

    let html = "";

    for (const key in data) {

        html += `

        <div class="row mb-2">

            <div class="col-5 fw-bold">

                ${formatLabel(key)}

            </div>

            <div class="col-7">

                ${data[key] || "-"}

            </div>

        </div>

        `;

    }

    const photo = localStorage.getItem("studentPhoto");

    if (photo) {

        html += `

        <hr>

        <div class="text-center">

            <img
                src="${photo}"
                class="img-thumbnail"
                style="width:180px;height:220px;object-fit:cover;">

        </div>

        `;

    }

    document.getElementById("previewData").innerHTML =
        html;

}

// ==========================================
// Convert Field IDs into Labels
// ==========================================
function formatLabel(key) {

    const labels = {

        admissionType: "Admission Type",

        branch: "Branch",

        studentName: "Student Name",

        fatherName: "Father Name",

        motherName: "Mother Name",

        dob: "Date of Birth",

        studentMobile: "Student Mobile",

        parentMobile: "Parent Mobile",

        email: "Email",

        aadhaar: "Aadhaar Number",

        apaar: "APAAR ID",

        address: "Address",

        qualification: "Qualification",

        collegeName: "College Name",

        board: "Board / University",

        hallticket: "Hall Ticket Number",

        marks: "Marks / CGPA",

        percentage: "Percentage",

        passingYear: "Year of Passing",

        entranceHall: "Entrance Hall Ticket",

        rank: "Rank",

        guardianName: "Guardian Name",

        relationship: "Relationship",

        occupation: "Occupation",

        income: "Annual Income",

        parentEmail: "Parent Email",

        parentAddress: "Parent Address"

    };

    return labels[key] || key;

}

// ==========================================
// Start Application
// ==========================================
loadStep(currentStep);