const express = require("express")
const router = express.Router()
const { verify, authorizeRoles } = require("../Middlewares/auth")
const {
    createExam,
    getAllExams,
    getExamById,
    getExamByClassId,
    updateExam,
    deleteExam,
    getExamsByClassAndTeacher,
    getExamsBySubjectAndClass,
    getAvrageExam
} = require("../Controllers/ExamController")

router.post("/createExam", verify, authorizeRoles("admin", "teacher"), createExam)
router.get("/getAllExams", verify, authorizeRoles("admin", "teacher", "student"), getAllExams)
router.get("/getExamByClassId/:classId", verify, authorizeRoles("admin", "teacher", "student"), getExamByClassId)
router.get("/getExamById/:examId", verify, authorizeRoles("admin", "teacher", "student"), getExamById)
router.put("/updateExam/:examId", verify, authorizeRoles("admin", "teacher"), updateExam)
router.delete("/deleteExam/:examId", verify, authorizeRoles("admin", "teacher"), deleteExam)
router.get("/getExamsByClassAndTeacher/:classId/teacher/:teacherId", verify, authorizeRoles("admin", "teacher"), getExamsByClassAndTeacher)
router.get('/getExamsBySubjectAndClass/', verify, authorizeRoles("admin", "teacher", "student"), getExamsBySubjectAndClass);
router.get('/getAvrageExam/:examId', verify, authorizeRoles("admin", "teacher", "student"), getAvrageExam)


module.exports = router