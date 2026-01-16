const asyncHandler = require("express-async-handler");
const { getAllStudents, addNewStudent, getStudentDetail, setStudentStatus, updateStudent } = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
    //write your code
    const { name, className, section, roll } = req.query;
    
    const payload = {
        name,
        className,
        section,
        roll
    };

    const students = await getAllStudents(payload);

    res.status(200).json({
        success: true,
        message: "Students retrieved successfully",
        data: students,
        total: students.length
    });

});

const handleAddStudent = asyncHandler(async (req, res) => {
    //write your code
    const studentData = req.body;

    const payload = {
        ...studentData
    };

    if (studentData.classId) {
        payload.class = studentData.classId.toString();
        delete payload.classId;
    }

    if (studentData.sectionId) {
        payload.section = studentData.sectionId.toString();
        delete payload.sectionId;
    }

    const result = await addNewStudent(payload);

    res.status(201).json({
        success: true,
        message: result.message,
        data: null
    });

});

const handleUpdateStudent = asyncHandler(async (req, res) => {
    //write your code
    const { id } = req.params;
    
    const studentId = parseInt(id);
    if (isNaN(studentId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid student ID",
            data: null
        });
    }

    const { basicDetails, profileDetails } = req.body;

    if (!basicDetails || !basicDetails.name || !basicDetails.email) {
        return res.status(400).json({
            success: false,
            message: "basicDetails with name and email are required",
            data: null
        });
    }

    const payload = {
        userId: studentId, 
        name: basicDetails.name,
        email: basicDetails.email
    };

    if (profileDetails) {
        if (profileDetails.phone) payload.phone = profileDetails.phone;
        if (profileDetails.gender) payload.gender = profileDetails.gender;
        if (profileDetails.dob) payload.dob = profileDetails.dob;
        if (profileDetails.classId) payload.class = profileDetails.classId.toString(); 
        if (profileDetails.sectionId) payload.section = profileDetails.sectionId.toString(); 
        if (profileDetails.roll) payload.roll = profileDetails.roll;
        if (profileDetails.fatherName) payload.fatherName = profileDetails.fatherName;
        if (profileDetails.fatherPhone) payload.fatherPhone = profileDetails.fatherPhone;
        if (profileDetails.motherName) payload.motherName = profileDetails.motherName;
        if (profileDetails.motherPhone) payload.motherPhone = profileDetails.motherPhone;
        if (profileDetails.guardianName) payload.guardianName = profileDetails.guardianName;
        if (profileDetails.guardianPhone) payload.guardianPhone = profileDetails.guardianPhone;
        if (profileDetails.relationOfGuardian) payload.relationOfGuardian = profileDetails.relationOfGuardian;
        if (profileDetails.currentAddress) payload.currentAddress = profileDetails.currentAddress;
        if (profileDetails.permanentAddress) payload.permanentAddress = profileDetails.permanentAddress;
        if (profileDetails.admissionDate) payload.admissionDate = profileDetails.admissionDate;
        if (typeof profileDetails.systemAccess === 'boolean') payload.systemAccess = profileDetails.systemAccess;
    }

    const result = await updateStudent(payload);

    res.status(200).json({
        success: true,
        message: result.message,
        data: null
    });

});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
    //write your code
    const { id } = req.params;

    const studentId = parseInt(id);
    if (isNaN(studentId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid student ID",
            data: null
        });
    }

    const student = await getStudentDetail(studentId);

    res.status(200).json({
        success: true,
        message: "Student details retrieved successfully",
        data: student
    });
});

const handleStudentStatus = asyncHandler(async (req, res) => {
    //write your code
    const { id } = req.params;
    
    const { is_active } = req.body;

    if (typeof is_active !== 'boolean') {
        return res.status(400).json({
            success: false,
            message: "is_active field is required and must be a boolean",
            data: null
        });
    }

    const reviewerId = req.user?.id;

    const payload = {
        userId: parseInt(id),
        reviewerId,
        status: is_active
    };

    const result = await setStudentStatus(payload);

    res.status(200).json({
        success: true,
        message: result.message,
        data: null
    });
});

module.exports = {
    handleGetAllStudents,
    handleGetStudentDetail,
    handleAddStudent,
    handleStudentStatus,
    handleUpdateStudent,
};
