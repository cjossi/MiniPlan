// -----employeeService.test.js-----
import test from  "node:test";
import assert from "node:assert/strict";

import {
    getAllEmployees,
    getActiveEmployees,
    getFullTimeEmployees,
    getTotalActiveHours,
    getEmployeeById,
    getInactiveEmployees
} from "../src/services/employeeService.js"

test("return all five employees", () => {
    const employees = getAllEmployees();

    assert.strictEqual(employees.length, 5);
});

test("return four active employees", () => {
    const activeEmployees = getActiveEmployees();

    assert.strictEqual(activeEmployees.length, 4);
});

test("return only active employees", () => {
    const activeEmployees = getActiveEmployees();

    assert.strictEqual(
        activeEmployees.every(employee => employee.active),
        true
    );
});

test("returns only inactive employees", () => {
    const inactiveEmployees = getInactiveEmployees();

    assert.strictEqual(inactiveEmployees.length, 1);

    assert.ok(
        inactiveEmployees.every(employee => employee.active === false)
    );

    assert.strictEqual(inactiveEmployees[0].name, "Oliver");
});

test("return Alice and Charlotte as full-time employees", () => {
    const fullTimeEmployee = getFullTimeEmployees();
    const employeeNames = fullTimeEmployee.map(employee => employee.name)

    assert.deepStrictEqual(employeeNames, ['Alice', 'Charlotte']); //Because not se same table in memory, even if identical. Raise error if strictEqual is used
});

test("calculate 128 total active weekly hours", () => {
    const totalActiveHours = getTotalActiveHours();

    assert.strictEqual(totalActiveHours, 128);
});

test("find Oliver by ID", () => {
    const employee = getEmployeeById(3);

    assert.strictEqual(employee.name, "Oliver")
});

test("return undefined for an unknown ID", () => {
    const employee = getEmployeeById(999);

    assert.strictEqual(employee, undefined)
});