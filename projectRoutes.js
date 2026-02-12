const express = require("express");
const Project = require("../models/Project");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", auth, async (req, res) => {
    if (req.user.role !== "student") {
        return res.status(403).json({ message: "Only students can create projects" });
    }

    const project = new Project({
        title: req.body.title,
        description: req.body.description,
        studentId: req.user.id
    });

    await project.save();
    res.json(project);
});

router.get("/", auth, async (req, res) => {
    if (req.user.role === "student") {
        const projects = await Project.find({ studentId: req.user.id });
        return res.json(projects);
    }

    const projects = await Project.find();
    res.json(projects);
});

router.get("/:id", auth, async (req, res) => {
    const project = await Project.findById(req.params.id);

    if (
        req.user.role === "student" &&
        project.studentId.toString() !== req.user.id
    ) {
        return res.status(403).json({ message: "Access denied" });
    }

    res.json(project);
});

router.put("/:id", auth, async (req, res) => {
    if (req.user.role !== "supervisor") {
        return res.status(403).json({ message: "Only supervisors allowed" });
    }

    const project = await Project.findByIdAndUpdate(
        req.params.id,
        { ...req.body, supervisorId: req.user.id },
        { new: true }
    );

    res.json(project);
});

router.delete("/:id", auth, async (req, res) => {
    if (req.user.role !== "supervisor") {
        return res.status(403).json({ message: "Only supervisors allowed" });
    }

    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project Deleted" });
});

module.exports = router;
