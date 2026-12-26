const API_URL = "http://localhost:3000/api";

// =====================================
// Helper Function
// =====================================

function getValue(id) {

    const element = document.getElementById(id);

    if (element) {

        return element.value.trim();

    }

    return getField(id);

}

// =====================================
// SAVE STUDENT
// =====================================

async function saveStudent() {

    const student = {

        // -----------------------
        // STEP-1
        // -----------------------

        admission_type: getValue("admissionType"),
        branch: getValue("branch"),

        student_name: getValue("studentName"),
        father_name: getValue("fatherName"),
        mother_name: getValue("motherName"),

        gender: getValue("gender"),
        dob: getValue("dob"),
        blood_group: getValue("bloodGroup"),

        caste: getValue("caste"),

        sub_caste: getValue("subCaste"),

        mother_tongue: getValue("motherTongue"),

        religion: getValue("religion"),

        // -----------------------
        // STEP-2
        // -----------------------

        student_mobile: getValue("studentMobile"),
        parent_mobile: getValue("parentMobile"),
        email: getValue("email"),

        aadhaar: getValue("aadhaar"),
        apaar: getValue("apaar"),

        address: getValue("address"),
        pincode: getValue("pincode"),

        // -----------------------
        // STEP-3
        // -----------------------

        qualification: getValue("qualification"),
        college_name: getValue("collegeName"),
        board: getValue("board"),

        hallticket: getValue("hallticket"),
        marks: getValue("marks"),

        percentage: getValue("percentage"),
        passing_year: getValue("passingYear"),

        entrance_hall: getValue("entranceHall"),

        rank: getValue("rank"),
        preferred_branch: getValue("preferredBranch"),

        // -----------------------
        // STEP-4
        // -----------------------

        guardian_name: getValue("guardianName"),
        relationship: getValue("relationship"),

        occupation: getValue("occupation"),
        income: getValue("income"),

        parent_email: getValue("parentEmail"),
        parent_address: getValue("parentAddress"),

        // -----------------------
        // STEP-5
        // -----------------------

        photo: localStorage.getItem("studentPhoto") || ""

    };

    const response = await fetch(`${API_URL}/students`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(student)

    });

    return await response.json();

}

// =====================================
// GET ALL STUDENTS
// =====================================

async function getStudents() {

    const response = await fetch(`${API_URL}/students`);

    return await response.json();

}

// =====================================
// EXPORT EXCEL
// =====================================

function exportExcel() {

    window.open(

        `${API_URL}/students/export`,

        "_blank"

    );

}