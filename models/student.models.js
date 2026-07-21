const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
    studentRegistrationNumber : String,
    studentId : String,
    studentName : String,
    fatherGaurdianName : String,
    class : String,
    emergencyContact : Number,
    studentProfileImage : String,
});

const Student = mongoose.model('Student', StudentSchema);

module.exports = Student;  