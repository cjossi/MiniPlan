// -----app.js-----

// Import
import express from "express";

import {
    getAllEmployees,
    getActiveEmployees,
    getInactiveEmployees,
    getFullTimeEmployees,
    getTotalActiveHours,
    getEmployeeById
} from "./services/employeeService.js";

const app = express();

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

export { app };