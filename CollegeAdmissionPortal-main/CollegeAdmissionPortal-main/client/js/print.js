// ===========================================
// SJCET PRINT APPLICATION
// ===========================================

// Get Student Data
const student = JSON.parse(localStorage.getItem("printStudent"));

if (!student) {

    alert("No student data found.");

    window.close();

}

// ===========================================
// Helper Function
// ===========================================

function setValue(id, value) {

    const element = document.getElementById(id);

    if (!element) return;

    element.innerHTML = value ? value : "";

}

// ===========================================
// Application Details
// ===========================================

setValue("application_no", student.application_no);
setValue("admission_type", student.admission_type);
setValue("branch", student.branch);

// ===========================================
// Personal Details
// ===========================================

setValue("student_name", student.student_name);
setValue("father_name", student.father_name);
setValue("mother_name", student.mother_name);
setValue("gender", student.gender);
setValue("dob", student.dob);

setValue("aadhaar", student.aadhaar);
setValue("apaar", student.apaar);

setValue("blood_group", student.blood_group);
setValue("caste", student.caste);
setValue("sub_caste", student.sub_caste);
setValue("mother_tongue", student.mother_tongue);
setValue("religion", student.religion);

// ===========================================
// Contact Details
// ===========================================

setValue("student_mobile", student.student_mobile);
setValue("parent_mobile", student.parent_mobile);
setValue("email", student.email);
setValue("parent_email", student.parent_email);
setValue("address", student.address);

// ===========================================
// Academic Details
// ===========================================

setValue("qualification", student.qualification);
setValue("college_name", student.college_name);
setValue("board", student.board);
setValue("hallticket", student.hallticket);
setValue("percentage", student.percentage);
setValue("passing_year", student.passing_year);
setValue("entrance_exam", student.entrance_exam);
setValue("entrance_hall", student.entrance_hall);
setValue("rank", student.rank);
setValue("preferred_branch", student.preferred_branch);

// ===========================================
// Parent Details
// ===========================================

setValue("guardian_name", student.guardian_name);
setValue("relationship", student.relationship);
setValue("occupation", student.occupation);
setValue("income", student.income);
setValue("parent_address", student.parent_address);

// ===========================================
// Student Photo
// ===========================================

const photo = document.getElementById("studentPhoto");

if (student.photo && student.photo !== "") {

    photo.src = student.photo;

} else {

    const localPhoto = localStorage.getItem("studentPhoto");

    if (localPhoto) {

        photo.src = localPhoto;

    } else {

        photo.src = "../assets/default-user.png";

    }

}

// ===========================================
// Current Date
// ===========================================

const today = new Date();

document.getElementById("printDate").innerHTML =
today.toLocaleDateString("en-IN");

// ===========================================
// Print
// ===========================================

// Uncomment this after final testing
window.print();