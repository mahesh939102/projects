const express = require("express");

const router = express.Router();

const {

    saveStudent,
    getStudents,
    updateStudent,
    resetStudents,
    exportExcel

} = require("../controllers/studentController");

router.post("/students", saveStudent);

router.get("/students", getStudents);

router.put("/students/:id", updateStudent);

router.delete("/students/reset", resetStudents);

router.get("/students/export", exportExcel);

module.exports = router;