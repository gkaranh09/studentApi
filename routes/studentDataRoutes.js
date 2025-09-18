const express = require("express");
const studentRouter = express.Router();
const {
  getAllStuDetails,
  handelStudentUpdate,
  searchStudents,
  apiCreatedBy,
} = require("../controllers/handelStudentApi");
studentRouter.get("/", getAllStuDetails);
studentRouter.post("/addData", handelStudentUpdate);
studentRouter.get("/searchStudents", searchStudents);
studentRouter.get("/ApiCreatedBy", apiCreatedBy);
module.exports = studentRouter;
