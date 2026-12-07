// -----app.js-----

// Import
import express from "express";

import {
    getAllEmployees,
    getActiveEmployees,
    getInactiveEmployees,
    getFullTimeEmployees,
    getTotalActiveHours,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee
} from "./services/employeeService.js";

const app = express();

app.use(express.json());

// ===============
// ----- GET -----
// ===============
app.get("/", (req, res) => {
    res.send("Welcome to MiniPlan!");
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        application: "MiniPlan"
    });
});

app.get("/api/employees/active", (req, res) => {
    res.json({
        employees: getActiveEmployees()
    });
});

app.get("/api/employees/full-time", (req, res) => {
    res.json({
        employees: getFullTimeEmployees()
    });
});

app.get("/api/employees/total-active-hours", (req, res) => {
    res.json({
        totalActiveHours: getTotalActiveHours()
    });
});

app.get("/api/employees", (req, res) => {
    const active = req.query.active;
    
    if (active === undefined) {
        return res.json({
            employees: getAllEmployees()
        });
    }
    
    if (active !== "true" && active !== "false") {
        return res.status(400).json({
            error: "The active status is invalid."
        });
    }

    if (active === "true") {
        return res.json({
            employees: getActiveEmployees()
        });
    }

    res.json({
        employees: getInactiveEmployees()
    });
});

app.get("/api/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid employee ID."
        });
    }
    const employee = getEmployeeById(id);
    if (employee === undefined) {
        return res.status(404).json({
            error: `Employee with id ${id} not found.`
        });
    }
    res.json({ employee });
});

// ================
// ----- POST -----
// ================
app.post("/api/employees", (req, res) => {
    if (
        typeof req.body !== "object"  ||
        req.body === null ||
        Array.isArray(req.body)
    ) {
        return res.status(400).json({
            error: "Invalid request body."
        });
    }
    const { name, weeklyHours, active } = req.body;

    // Checks
    if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({
            error: "Name is not defined."
        });
    }

    if (!Number.isInteger(weeklyHours) ||
        (weeklyHours < 1 || weeklyHours > 40)) {
        return res.status(400).json({
            error: "Weekly hours is not correct."
        });
    }

    if (typeof active !== "boolean") {
        return res.status(400).json({
            error: "Active is not a boolean."
        });
    }

    return res.status(201).json({
        employee: createEmployee(name.trim(), weeklyHours, active)
    });
});

// =================
// ----- PATCH -----
// =================
app.patch("/api/employees/:id", (req, res) => {
    // -----Checks-----
    // Request not valid
    if (
        typeof req.body !== "object" ||
        req.body === null ||
        Array.isArray(req.body)
    ) {
        return res.status(400).json({
            error: "Invalid request body."
        });
    }

    const id = Number(req.params.id);
    const updates = req.body;

    const allowedFields = [ "name", "weeklyHours", "active" ];
    const keys = Object.keys(updates);

    // Unknown or not allowed property
    if (
        keys.length === 0 ||
        !keys.every(key => allowedFields.includes(key))
    ) {
        return res.status(400).json({
            error: "Unknown or not allowed property."
        });
    }

    const { name, weeklyHours, active } = updates;

    // Id not valid
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid id."
        });
    }

    // Invalid name if given
    if (
        name !== undefined &&
        (typeof name !== "string" || name.trim() === "")
    ) {
        return res.status(400).json({
            error: "Invalid name format."
        });
    } else if (name !== undefined) {
        updates.name = name.trim();
    }

    // Invalid hours if given
    if (weeklyHours !== undefined && (
            !Number.isInteger(weeklyHours) ||
            (weeklyHours < 1 || weeklyHours > 40)
        )) {
        return res.status(400).json({
            error: "Weekly hours is not correct."
        });
    }

    // Invalid status, if given
    if (active !== undefined && typeof active !== "boolean") {
        return res.status(400).json({
            error: "Active is not a boolean."
        });
    }

    // Employee update:
    const employee = updateEmployee(id, updates);

    // Nonexistant employee
    if (employee === undefined) {
        return res.status(404).json({
            error: "Employee not found."
        });
    }

    return res.json({ employee });
});

// ==================
// ----- DELETE -----
// ==================
app.delete("/api/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    // Id not valid
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid id."
        });
    }

    const isDeleted = deleteEmployee(id);

    if (isDeleted === false) {
        return res.status(404).json({
            error: "Employee not found."
        });
    }

    return res.status(204).end();
});

export { app };