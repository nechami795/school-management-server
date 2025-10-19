const express = require("express")
const router = express.Router()
const { verify, authorizeRoles } = require("../Middlewares/auth")

const {
    createGrade,
    getAllGrades,
    getGradesByStudentId,
    deleteGrade,
    updateGrade,
    uploadGradesFromExcel,
    getGradesByExamAndClass,
    getAverageGradeBySubjectOfYear,
    averageGradeOfClassByExamId
} = require("../Controllers/GradeController")

router.post("/createGrade", verify, authorizeRoles("admin", "teacher"), createGrade)
router.get("/getAllGrades", verify, authorizeRoles("admin", "teacher"), getAllGrades)
router.get("/getGradesByStudentId/:studentId", verify, authorizeRoles("admin", "teacher", "student"), getGradesByStudentId)
router.delete("/deleteGrade/:gradeId", verify, authorizeRoles("admin", "teacher"), deleteGrade)
router.put("/updateGrade/:gradeId", verify, authorizeRoles("admin", "teacher"), updateGrade)
router.post("/uploadGradesFromExcel/:examId", verify, authorizeRoles("admin", "teacher"), uploadGradesFromExcel)
router.get("/getGradesByExamAndClass/:examId", verify, authorizeRoles("admin", "teacher"), getGradesByExamAndClass)
router.get("/getAverageGradeBySubjectOfYear/", verify, authorizeRoles("admin", "teacher"), getAverageGradeBySubjectOfYear)
router.post("/uploadGradesFromExcel/:examId", uploadGradesFromExcel)
router.get("/getGradesByExamAndClass/:examId", getGradesByExamAndClass)
router.get("/getAverageGradeBySubjectOfYear/", getAverageGradeBySubjectOfYear)
router.get("/averageGradeOfClassByExamId/:examId", averageGradeOfClassByExamId)

module.exports = router