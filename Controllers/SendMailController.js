const Teacher = require('../Models/TeacherModel');
const Class = require('../Models/ClassModel');
const Student = require('../Models/StudentModel');
const nodemailer = require('nodemailer');

async function sendMail(req, res) {
  const { recipientType, recipients, message } = req.body;
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,           
      pass: process.env.EMAIL_PASSWORD,  
    },
  });

  try {
    let emails = [];

    if (recipientType === 'student') {
      const students = await Student.find({ _id: { $in: recipients } });
      emails = students.map(s => s.email);
    } else if (recipientType === 'class') {
      const classes = await Class.find({ _id: { $in: recipients } });
      for (const c of classes) {
        const studentsInClass = await Student.find({ classId: c._id });
        emails.push(...studentsInClass.map(s => s.email));
      }
    } else if (recipientType === 'teacher') {
      const teachers = await Teacher.find({ _id: { $in: recipients } });
      emails = teachers.map(t => t.email);
    }

    emails = [...new Set(emails)];

    if (emails.length === 0) {
      return res.status(400).json({ success: false, message: "No valid recipients found" });
    }

    const mailOptions = {
      from: process.env.EMAIL,
      subject: "Message from system",
      text: message,
    };

    if (emails.length === 1) {
      mailOptions.to = emails[0];  
    } else {
      mailOptions.to = process.env.EMAIL;
      mailOptions.bcc = emails;         
    }

    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { sendMail };
