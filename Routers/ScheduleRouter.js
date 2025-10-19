const express = require('express');
const router = express.Router();
const { verify, authorizeRoles } = require("../Middlewares/auth")


const { 
    createSchedule, 
    getTeacherSchedule, 
    updateSchedule, 
    deleteSchedule ,
    getAllSchedules
} = require("../Controllers/ScheduleController")

router.post('/createSchedule',verify, authorizeRoles("admin","teacher"), createSchedule)
router.get('/getTeacherSchedule/:teacherId',verify, authorizeRoles("admin","teacher"), getTeacherSchedule)
router.get('/getAllSchedules/',verify, authorizeRoles("admin","teacher"), getAllSchedules)
router.put('/updateSchedule/:scheduleId',verify, authorizeRoles("admin"), updateSchedule)
router.delete('/deleteSchedule/:scheduleId',verify, authorizeRoles("admin"), deleteSchedule)
module.exports = router
