const Class = require('../Models/ClassModel');
const Student = require('../Models/StudentModel');

const { createStudent } = require("./StudentController")

async function createClass(req, res) {
    try {
        const { className } = req.body;
        const newClass = new Class({ name: className });
        await newClass.save();

        res.status(200).json(newClass);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

async function getClassById(req, res) {
    try {
        const { classId } = req.params;
        const classObj = await Class.findById(classId).populate('students').populate('teachers');
        if (!classObj) return res.status(404).json({ error: "Class not found" });
        res.status(200).json(classObj);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function getClassByStudentId(req, res) {
    try {
        const { studentId } = req.params;
        const classObj = await Class.findOne({ students: studentId }).populate('students').populate('teachers');
        if (!classObj) return res.status(404).json({ error: "Class not found" });
        res.status(200).json(classObj);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
async function getAllClasses(req, res) {
    try {
        const classes = await Class.find().populate('students')
        res.status(200).json(classes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function updateClass(req, res) {
    try {
        const { classId } = req.params;
        const updateData = req.body;
        const updatedClass = await Class.findByIdAndUpdate(classId, updateData, { new: true });
        if (!updatedClass)
            return res.status(404).json({ error: "Class not found" });
        res.status(200).json(updatedClass);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function getClassesByTeacher(req, res) {
    try {
        const { teacherId } = req.params;
        const classes = await Class.find({ teachers: teacherId }).populate('students');
        res.json(classes);
    } catch (error) {
        console.error('Error fetching classes:', error);
        res.status(500).json({ message:'Error fetching classes:' });
    }
};

async function addStudentsFromExcel(req, res) {
    const { classId } = req.params;
    const { students } = req.body;

    try {
        for (let studentData of students) {
            if (!studentData.classId) {
                studentData.classId = classId;
            }

            if (!studentData.studentId) {
                continue; 
            }
            const fakeReq = { body: studentData };
            const fakeRes = {
                status: () => ({ json: () => { } }),
                json: () => { },
            };

            await createStudent(fakeReq, fakeRes);
        }

        res.send("All students from the file were successfully added.");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error creating students from file");
    }
}
const deletClass = async (req, res) => {
    try {
        const { classId } = req.params;
        const deletedClass = await Class.findByIdAndDelete(classId);
        if (!deletedClass) {
            return res.status(404).json({ error: "Class not found" });
        }
        await Student.deleteMany({ class: classId });

        res.status(200).json({ message: "Class and its students deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


module.exports = {
    createClass,
    getAllClasses,
    getClassById,
    getClassByStudentId,
    updateClass,
    getClassesByTeacher,
    addStudentsFromExcel,
    deletClass
}
