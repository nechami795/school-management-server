const express = require("express")
const { verify, authorizeRoles } = require("../Middlewares/auth")

const router = express.Router()
const {
    createClass,
    getAllClasses,
    getClassById,
    getClassByStudentId,
    updateClass,
    getClassesByTeacher,
    addStudentsFromExcel,
    deletClass
} = require("../Controllers/CalssController")


router.post("/createClass", verify, authorizeRoles("admin"), createClass)
router.get("/getAllClasses", verify, authorizeRoles("admin", "teacher", "student"), getAllClasses)
router.get("/getClassById/:classId", verify, authorizeRoles("admin", "teacher", "student"), getClassById)
router.get("/getClassByStudentId/:studentId", verify, authorizeRoles("admin", "teacher", "student"), getClassByStudentId)
router.put("/updateClass", verify, authorizeRoles("admin"), updateClass)
router.get("/getClassesByTeacher/:teacherId", verify, authorizeRoles("admin", "teacher"), getClassesByTeacher)
router.post("/addStudentsFromExcel/:classId", verify, authorizeRoles("admin", "teacher"), addStudentsFromExcel)
router.delete("/deletClass/:classId", verify, authorizeRoles("admin"), deletClass)


module.exports = router