const express = require("express")
const router = express.Router()
const { verify, authorizeRoles } = require("../Middlewares/auth")

const {
    getSubjectById,
    deleteSubject,
    updateSubject,
    createSubject,
    getSubjects,
    getSubjectsByTeacherId
} = require("../Controllers/SubjectController")

router.post("/createSubject", verify, authorizeRoles("admin"), createSubject)
router.get("/getSubjects", verify, authorizeRoles("admin", "teacher", "student"), getSubjects)
router.get("/getSubjectById/:id", verify, authorizeRoles("admin", "teacher"), getSubjectById)
router.get("/getSubjectsByTeacherId/:teacherId", verify, authorizeRoles("admin", "teacher"), getSubjectsByTeacherId)
router.put("/updateSubject/:id", verify, authorizeRoles("admin", "teacher"), updateSubject)
router.delete("/deleteSubject/:id", verify, authorizeRoles("admin"), deleteSubject)

module.exports = router;
