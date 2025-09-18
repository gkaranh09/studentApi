const { studentModel } = require("../models/studentSchema");

async function getAllStuDetails(req, res) {
  try {
    const data = await studentModel.find({});
    res.json(data);
  } catch (error) {
    res.json({ error: error });
  }
  // console.log(data);
}
async function handelStudentUpdate(req, res) {
  const body = req.body;

  if (!body || !body.fullName || !body.division || !body.rollNo || !body.year) {
    return res.status(400).json({ status: "require All Feild" });
  } else {
    const data = await studentModel.create({
      fullName: body.fullName,
      rollNo: body.rollNo,
      division: body.division,
      year: body.year,
      email: body.email,
    });

    // console.log("hello");
    return res
      .status(200)
      .json({ statue: "data added Succesfully", dataAdded: data });
  }
}

async function searchStudents(req, res) {
  try {
    const { name, rollNo, division, year, email } = req.query;

    let query = {};

    if (name) {
      query.fullName = { $regex: new RegExp(name, "i") }; // case-insensitive
    }
    if (rollNo) {
      query.rollNo = rollNo; // exact match
    }
    if (division) {
      query.division = division; // exact match
    }
    if (year) {
      query.year = parseInt(year);
    }
    if (email) {
      query.email = { $regex: new RegExp(email, "i") };
    }

    const students = await studentModel.find(query);

    if (students.length === 0) {
      return res.status(404).json({ status: "No student found" });
    }

    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function apiCreatedBy(req, res) {
  try {
    const query = { year: 3, division: "A", rollNo: 54 }; // rollNo is string

    const student = await studentModel.findOne(query); // findOne since it's a unique rollNo
    console.log(student);

    if (!student) {
      return res.status(404).json({
        status: "No student found",
        createdBy: "Your Name",
      });
    }

    res.status(200).json({
      student: student,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
      createdBy: "Your Name",
    });
  }
}

module.exports = {
  getAllStuDetails,
  handelStudentUpdate,
  searchStudents,
  apiCreatedBy,
};
