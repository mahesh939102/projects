const ExcelJS = require("exceljs");
const db = require("../database/db");

// ======================================
// SAVE STUDENT
// ======================================
const saveStudent = (req, res) => {

    const student = req.body;

    const year = new Date().getFullYear();

    const branch = student.branch.toUpperCase();

    db.get(

        `SELECT COUNT(*) AS total FROM students WHERE branch=?`,

        [branch],

        (err, row) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: err.message
                });

            }

            const serial = String(row.total + 1).padStart(4, "0");

            const applicationNo =
                `SJCET/${year}/${branch}/${serial}`;

           const sql = `
INSERT INTO students (
application_no,
admission_type,
branch,
student_name,
father_name,
mother_name,
gender,
dob,
blood_group,

caste,

sub_caste,

mother_tongue,

religion,
student_mobile,
parent_mobile,
email,
aadhaar,
apaar,
address,
pincode,
qualification,
college_name,
board,
hallticket,
marks,
percentage,
passing_year,
entrance_hall,
rank,
preferred_branch,
guardian_name,
relationship,
occupation,
income,
parent_email,
parent_address,
photo,
created_at
)
VALUES (
?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?
)
`;

            const values = [

                applicationNo,

                student.admission_type,

                student.branch,

                student.student_name,

                student.father_name,

                student.mother_name,

                student.gender,

                student.dob,

                student.blood_group,

                student.caste,

                student.sub_caste,

                student.mother_tongue,

                student.religion,

                student.student_mobile,

                student.parent_mobile,

                student.email,

                student.aadhaar,

                student.apaar,

                student.address,

                student.pincode,

                student.qualification,

                student.college_name,

                student.board,

                student.hallticket,

                student.marks,

                student.percentage,

                student.passing_year,

                student.entrance_hall,

                student.rank,

                student.preferred_branch,

                student.guardian_name,

                student.relationship,

                student.occupation,

                student.income,

                student.parent_email,

                student.parent_address,

                student.photo,

                new Date().toISOString()

            ];

            db.run(sql, values, function (err) {

                if (err) {

                    return res.status(500).json({

                        success: false,

                        message: err.message

                    });

                }

                res.json({

                    success: true,

                    application_no: applicationNo,

                    student_id: this.lastID,

                    message: "Student Saved Successfully"

                });

            });

        }

    );

};


// ======================================
// GET ALL STUDENTS
// ======================================

const getStudents = (req, res) => {

    const sql = `

    SELECT *

    FROM students

    ORDER BY id DESC

    `;

    db.all(sql, [], (err, rows) => {

        if (err) {

            return res.status(500).json({

                success: false,

                message: err.message

            });

        }

        res.json({

            success: true,

            students: rows

        });

    });

};
// ======================================
// RESET STUDENTS
// ======================================

const resetStudents = (req, res) => {

    db.serialize(() => {

        db.run("DELETE FROM students");

        db.run("DELETE FROM sqlite_sequence WHERE name='students'");

        res.json({

            success: true,

            message: "All Admissions Reset Successfully"

        });

    });

};

// ======================================
// UPDATE STUDENT
// ======================================

const updateStudent=(req,res)=>{

    const id=req.params.id;

    const student=req.body;

    const sql=`

    UPDATE students SET

    student_name=?,
    father_name=?,
    mother_name=?,
    student_mobile=?,
    parent_mobile=?,
    email=?,
    address=?,
    qualification=?,
    percentage=?,
    rank=?,
    guardian_name=?,
    occupation=?

    WHERE id=?

    `;

    db.run(

        sql,

        [

            student.student_name,
            student.father_name,
            student.mother_name,
            student.student_mobile,
            student.parent_mobile,
            student.email,
            student.address,
            student.qualification,
            student.percentage,
            student.rank,
            student.guardian_name,
            student.occupation,
            id

        ],

        function(err){

            if(err){

                return res.status(500).json({

                    success:false,
                    message:err.message

                });

            }

            res.json({

                success:true,
                message:"Student Updated Successfully"

            });

        }

    );

};

// ======================================
// EXPORT EXCEL
// ======================================

const exportExcel = async (req, res) => {

    db.all(

        "SELECT * FROM students ORDER BY id DESC",

        [],

        async (err, rows) => {

            if (err) {

                return res.status(500).json({

                    success:false,

                    message:err.message

                });

            }

            const workbook = new ExcelJS.Workbook();

            const sheet = workbook.addWorksheet("Admissions");

            sheet.columns = [

                {header:"Application No",key:"application_no",width:25},
                {header:"Admission Type",key:"admission_type",width:18},
                {header:"Branch",key:"branch",width:15},

                {header:"Student Name",key:"student_name",width:28},
                {header:"Father Name",key:"father_name",width:28},
                {header:"Mother Name",key:"mother_name",width:28},

                {header:"Gender",key:"gender",width:12},
                {header:"DOB",key:"dob",width:15},

                {header:"Blood Group",key:"blood_group",width:15},
                {header:"Caste",key:"caste",width:15},
                {header:"Sub Caste",key:"sub_caste",width:15},
                {header:"Mother Tongue",key:"mother_tongue",width:18},
                {header:"Religion",key:"religion",width:15},

                {header:"Student Mobile",key:"student_mobile",width:18},
                {header:"Parent Mobile",key:"parent_mobile",width:18},

                {header:"Email",key:"email",width:30},

                {header:"Aadhaar",key:"aadhaar",width:20},
                {header:"APAAR",key:"apaar",width:20},

                {header:"Address",key:"address",width:40},
                {header:"Pincode",key:"pincode",width:12},

                {header:"Qualification",key:"qualification",width:18},
                {header:"College",key:"college_name",width:30},
                {header:"Board",key:"board",width:20},
                {header:"Hall Ticket",key:"hallticket",width:20},
                {header:"Marks",key:"marks",width:12},
                {header:"Percentage",key:"percentage",width:12},
                {header:"Passing Year",key:"passing_year",width:15},
                {header:"Entrance Hall",key:"entrance_hall",width:20},
                {header:"Rank",key:"rank",width:12},
                {header:"Preferred Branch",key:"preferred_branch",width:18},

                {header:"Guardian",key:"guardian_name",width:25},
                {header:"Relationship",key:"relationship",width:15},
                {header:"Occupation",key:"occupation",width:20},
                {header:"Income",key:"income",width:15},

                {header:"Parent Email",key:"parent_email",width:30},
                {header:"Parent Address",key:"parent_address",width:40},

                {header:"Submitted On",key:"created_at",width:25}

            ];

            rows.forEach(student=>{

                sheet.addRow(student);

            });

            sheet.getRow(1).font={

                bold:true

            };

            res.setHeader(

                "Content-Type",

                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"

            );

            res.setHeader(

                "Content-Disposition",

                'attachment; filename="SJCET_Admissions.xlsx"'

            );

            await workbook.xlsx.write(res);

            res.end();

        }

    );

};

module.exports={

    saveStudent,
    getStudents,
    updateStudent,
    resetStudents,
    exportExcel

};