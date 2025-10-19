const Teacher = require('../Models/TeacherModel');
const Class = require('../Models/ClassModel');
const Exam = require('../Models/ExamModel');
const bcrypt = require('bcrypt');
const nodemailer = require("nodemailer");


async function createTeacher(req, res) {
    try {
        const newTeacher = new Teacher(req.body);
        if (!newTeacher.password)
            newTeacher.password = newTeacher.teacherId

        if (!newTeacher.role) {
            newTeacher.role = 'teacher';
        }
        const hashedPassword = await bcrypt.hash(newTeacher.password, 10);
        newTeacher.password = hashedPassword;
        await newTeacher.save();
        sendEmail(
            newTeacher.email,
            "Welcome to the School System",
            `Dear ${newTeacher.firstName} ${newTeacher.lastName},
          
          We are pleased to inform you that you have been successfully added to the school system as a teacher.
          
          Best regards,  
          School Administration`
        );
        res.status(200).json({ message: "Teacher created successfully", teacher: newTeacher });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}
async function sendEmail(email, subject, message) {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL,
            pass: process.env.EMAIL_PASSWORD
        }
    });

    const mailOptions = {
        from: process.env.EMAIL,
        to: email,
        subject: subject,
        text: message
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log("Error sending email: ", error);
        } else {
            console.log("Email sent: " + info.response);
        }
    });
};

async function getAllTeachers(req, res) {
    try {
        const teachers = await Teacher.find()
            .populate('classes', 'name')
            .populate('exams', 'subject examDate');

        res.status(200).json(teachers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function getTeacherById(req, res) {
    try {
        const { teacherId } = req.params;
        const teacher = await Teacher.findById(teacherId)
            .populate('classes', 'name')
            .populate('exams', 'subject examDate');

        if (!teacher) {
            return res.status(404).json({ error: "Teacher not found" });
        }

        res.status(200).json(teacher);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


async function updateTeacher(req, res) {
    try {
        const { teacherId } = req.params;
        const teacher = await Teacher.findById(teacherId);
        if (!teacher) {
            return res.status(404).json({ error: "Teacher not found" });
        }

        for (let classId of teacher.classes) {
            const classObj = await Class.findById(classId);
            if (classObj) {
                classObj.teachers.pull(teacherId);
                await classObj.save();
            }
        }

        const updatedTeacher = await Teacher.findByIdAndUpdate(teacherId, req.body, { new: true });

        if (!updatedTeacher) {
            return res.status(404).json({ error: "Teacher not found after update" });
        }

        for (let classId of updatedTeacher.classes) {
            const classObj = await Class.findById(classId);
            if (classObj) {
                classObj.teachers.push(teacherId);
                await classObj.save();
            }
        }

        res.status(200).json({ message: "Teacher updated successfully", teacher: updatedTeacher });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function deleteTeacher(req, res) {
    try {
        const { teacherId } = req.params;
        const deletedTeacher = await Teacher.findByIdAndDelete(teacherId);

        if (!deletedTeacher) {
            return res.status(404).json({ error: "Teacher not found" });
        }

        await Class.updateMany({ teachers: teacherId }, { $pull: { teachers: teacherId } });

        await Exam.updateMany({ teacherId }, { $unset: { teacherId: "" } });

        res.status(200).json({ message: "Teacher deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = {
    createTeacher,
    getAllTeachers,
    getTeacherById,
    updateTeacher,
    deleteTeacher
};
