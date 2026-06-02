const express = require("express");
const router = express.Router();

const Student = require("../models/Student");


// CREATE

router.post("/add", async (req, res) => {

  try {

    const student = new Student(req.body);

    await student.save();

    res.status(201).json(student);

  } catch (error) {

    res.status(500).json(error);

  }

});


// READ

router.get("/all", async (req, res) => {

  try {

    const students = await Student.find();

    res.json(students);

  } catch (error) {

    res.status(500).json(error);

  }

});


// UPDATE

router.put("/update/:id", async (req, res) => {

  try {

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(student);

  } catch (error) {

    res.status(500).json(error);

  }

});


// DELETE

router.delete("/delete/:id", async (req, res) => {

  try {

    await Student.findByIdAndDelete(req.params.id);

    res.json({
      message: "Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json(error);

  }

});

module.exports = router;