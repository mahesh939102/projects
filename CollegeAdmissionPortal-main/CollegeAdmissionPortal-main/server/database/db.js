const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Database Path
const dbPath = path.join(__dirname, "admission.db");
console.log("Database Path:", dbPath);

// Connect Database
const db = new sqlite3.Database(dbPath, (err) => {

    if (err) {

        console.error("❌ Database Error:", err.message);

    } else {

        console.log("✅ SQLite Connected");

        db.run(

            `
            CREATE TABLE IF NOT EXISTS students (

                id INTEGER PRIMARY KEY AUTOINCREMENT,

                application_no TEXT,

                admission_type TEXT,

                branch TEXT,

                student_name TEXT,

                father_name TEXT,

                mother_name TEXT,

                gender TEXT,

                dob TEXT,

                student_mobile TEXT,

                parent_mobile TEXT,

                email TEXT,

                aadhaar TEXT,

                apaar TEXT,

                address TEXT,

                qualification TEXT,

                college_name TEXT,

                board TEXT,

                hallticket TEXT,

                marks TEXT,

                percentage REAL,

                passing_year TEXT,

                entrance_hall TEXT,

                rank INTEGER,

                guardian_name TEXT,

                relationship TEXT,

                occupation TEXT,

                income TEXT,

                parent_email TEXT,

                parent_address TEXT,

                blood_group TEXT,

                caste TEXT,

                sub_caste TEXT,

                mother_tongue TEXT,

                religion TEXT,

                pincode TEXT,

                preferred_branch TEXT,

                photo TEXT,

                created_at TEXT

            );
            `,

            (err) => {

                if (err) {

                    console.error("❌ Table Creation Error:", err.message);

                } else {

                    console.log("✅ Students Table Ready");

                }

            }

        );

    }

});

// Export Database
module.exports = db;