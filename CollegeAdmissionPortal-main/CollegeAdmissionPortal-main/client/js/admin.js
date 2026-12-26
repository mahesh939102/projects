// ======================================
// ADMIN LOGIN CHECK
// ======================================

if (localStorage.getItem("adminLoggedIn") !== "true") {

    window.location.href = "login.html";

}

console.log("Admin Dashboard Loaded");

let students = [];

// ======================================
// LOAD DASHBOARD
// ======================================

loadDashboard();

async function loadDashboard() {

    try {

        const result = await getStudents();

        if (!result.success) {

            alert("Unable to load students");

            return;

        }

        students = result.students;

        document.getElementById("totalStudents").innerHTML =
            students.length;

        let cse = 0;
        let ai = 0;
        let ds = 0;
        let ece = 0;

        let html = "";

        students.forEach((student, index) => {

            switch (student.branch) {

                case "CSE":
                    cse++;
                    break;

                case "CSE-AI":
                    ai++;
                    break;

                case "CSE-DS":
                    ds++;
                    break;

                case "ECE":
                    ece++;
                    break;

            }

            html += `

            <tr>

            <td>

            ${student.application_no}

            </td>

            <td>

            ${student.student_name}

            </td>

            <td>

            ${student.branch}

            </td>

            <td>

            ${student.student_mobile}

            </td>

            <td>

            <span class="badge bg-success">

            Submitted

            </span>

            </td>

            <td>

            <button

            class="btn btn-primary btn-sm me-1"

            onclick="viewStudent(${index})">

            👁 View

            </button>

            <button

            class="btn btn-success btn-sm me-1"

            onclick="printStudent(${index})">

            🖨 Print

            </button>

            <button

            class="btn btn-warning btn-sm me-1"

            onclick="editStudent(${index})">

            ✏ Edit

            </button>

            </td>

            </tr>

            `;

        });

        document.getElementById("studentTable").innerHTML = html;

        if(document.getElementById("cseCount"))
            document.getElementById("cseCount").innerHTML=cse;

        if(document.getElementById("aiCount"))
            document.getElementById("aiCount").innerHTML=ai;

        if(document.getElementById("eceCount"))
            document.getElementById("eceCount").innerHTML=ece;

    }

    catch(error){

        console.error(error);

        alert("Unable to load Dashboard.");

    }

}

// ======================================
// FORMAT DATE
// ======================================

function formatDate(date){

    if(!date) return "";

    return new Date(date).toLocaleString("en-IN");

}

// ======================================
// VIEW STUDENT
// ======================================

function viewStudent(index) {

    const s = students[index];

    let photo = "";

    if (s.photo) {

        photo = `

        <div class="text-center mb-4">

            <img

            src="${s.photo}"

            class="img-thumbnail"

            style="width:170px;height:210px;object-fit:cover;">

        </div>

        `;

    }

    document.getElementById("studentDetails").innerHTML = `

    ${photo}

    <table class="table table-bordered table-striped">

    <tbody>

    <tr><th width="35%">Application No</th><td>${s.application_no || ""}</td></tr>

    <tr><th>Admission Type</th><td>${s.admission_type || ""}</td></tr>

    <tr><th>Branch</th><td>${s.branch || ""}</td></tr>

    <tr><th>Student Name</th><td>${s.student_name || ""}</td></tr>

    <tr><th>Father Name</th><td>${s.father_name || ""}</td></tr>

    <tr><th>Mother Name</th><td>${s.mother_name || ""}</td></tr>

    <tr><th>Gender</th><td>${s.gender || ""}</td></tr>

    <tr><th>Date of Birth</th><td>${s.dob || ""}</td></tr>

    <tr><th>Student Mobile</th><td>${s.student_mobile || ""}</td></tr>

    <tr><th>Parent Mobile</th><td>${s.parent_mobile || ""}</td></tr>

    <tr><th>Email</th><td>${s.email || ""}</td></tr>

    <tr><th>Aadhaar</th><td>${s.aadhaar || ""}</td></tr>

    <tr><th>APAAR ID</th><td>${s.apaar || ""}</td></tr>

    <tr><th>Address</th><td>${s.address || ""}</td></tr>

    <tr><th>Qualification</th><td>${s.qualification || ""}</td></tr>

    <tr><th>College Name</th><td>${s.college_name || ""}</td></tr>

    <tr><th>Board / University</th><td>${s.board || ""}</td></tr>

    <tr><th>Hall Ticket</th><td>${s.hallticket || ""}</td></tr>

    <tr><th>Marks / CGPA</th><td>${s.marks || ""}</td></tr>

    <tr><th>Percentage</th><td>${s.percentage || ""}</td></tr>

    <tr><th>Passing Year</th><td>${s.passing_year || ""}</td></tr>

    <tr><th>Entrance Hall Ticket</th><td>${s.entrance_hall || ""}</td></tr>

    <tr><th>Rank</th><td>${s.rank || ""}</td></tr>

    <tr><th>Guardian Name</th><td>${s.guardian_name || ""}</td></tr>

    <tr><th>Relationship</th><td>${s.relationship || ""}</td></tr>

    <tr><th>Occupation</th><td>${s.occupation || ""}</td></tr>

    <tr><th>Annual Income</th><td>${s.income || ""}</td></tr>

    <tr><th>Parent Email</th><td>${s.parent_email || ""}</td></tr>

    <tr><th>Parent Address</th><td>${s.parent_address || ""}</td></tr>

    <tr><th>Submitted On</th><td>${formatDate(s.created_at)}</td></tr>

    </tbody>

    </table>

    `;

    const modal = new bootstrap.Modal(

        document.getElementById("viewModal")

    );

    modal.show();

}

// ======================================
// PRINT APPLICATION
// ======================================

function printStudent(index){

    localStorage.setItem(

        "printStudent",

        JSON.stringify(students[index])

    );

    window.open(

        "print.html",

        "_blank"

    );

}

// ======================================
// EDIT STUDENT
// ======================================

function editStudent(index){

    alert(

        "Edit Module will be added in Module-3."

    );

}

// ======================================
// SEARCH
// ======================================

const searchBox=document.getElementById("searchBox");

if(searchBox){

searchBox.addEventListener("keyup",function(){

const value=this.value.toLowerCase();

const rows=document.querySelectorAll("#studentTable tr");

rows.forEach(row=>{

row.style.display=row.innerText
.toLowerCase()
.includes(value)

?

""

:

"none";

});

});

}

// ======================================
// RESET
// ======================================

const resetBtn=document.getElementById("resetBtn");

if(resetBtn){

resetBtn.addEventListener("click",async()=>{

const ok=confirm(

"Delete ALL student applications?"

);

if(!ok) return;

const result=await resetStudents();

alert(result.message);

loadDashboard();

});

}

// ======================================
// LOGOUT
// ======================================

const logoutBtn=document.getElementById("logoutBtn");

if(logoutBtn){

logoutBtn.addEventListener("click",()=>{

if(confirm("Logout Admin?")){

localStorage.removeItem("adminLoggedIn");

window.location.href="login.html";

}

});

}
// =======================================
// EXPORT EXCEL
// =======================================

document.getElementById("exportBtn").addEventListener("click", function () {

    exportExcel();

});