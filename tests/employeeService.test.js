// -----employeeService.test.js-----
import test, { afterEach } from  "node:test";
import assert from "node:assert/strict";

import {
    getAllEmployees,
    getActiveEmployees,
    getFullTimeEmployees,
    getTotalActiveHours,
    getEmployeeById,
    getInactiveEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee
} from "../src/services/employeeService.js";

import { employees } from "../src/data/employees.js";

const initialEmployees = structuredClone(employees);

afterEach(() => {
    employees.splice(
        0,
        employees.length,
        ...structuredClone(initialEmployees)
    )
});

// =====================
// ----- POST TEST -----
// =====================
test("create and store a new employee", () => {
    const employee = createEmployee("Emma", 32, true);

    const employeeEmma = {
        id: 6,
        name: "Emma",
        weeklyHours: 32,
        active: true
    };

    assert.deepStrictEqual(employee, employeeEmma);

    assert.strictEqual(employees.length, 6);

    assert.deepStrictEqual(getEmployeeById(6), employeeEmma);

});

// ==================
// -----GET TEST-----
// ==================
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

    assert.strictEqual(employee.name, "Oliver");
});

test("return undefined for an unknown ID", () => {
    const employee = getEmployeeById(999);

    assert.strictEqual(employee, undefined);
});

// ======================
// ----- PATCH TEST -----
// ======================
test("update employee weekly hours", () => {
    const employee = updateEmployee(1, { weeklyHours: 32 });
    const dataEmployee = getEmployeeById(1);

    assert.deepStrictEqual(employee, dataEmployee);

    assert.deepStrictEqual(
        employee,
        { id: 1, name: "Alice", weeklyHours: 32, active: true }
    );
});

test("deactivate employee", () => {
    const employee = updateEmployee(1, { active: false });
    const dataEmployee = getEmployeeById(1);

    assert.deepStrictEqual(employee, dataEmployee);

    assert.deepStrictEqual(
        employee,
        { id: 1, name: "Alice", weeklyHours: 40, active: false }
    );
});

test("update multiple fields for one employee", () => {
    const employee = updateEmployee(
        1,
        { name: "Victoria", weeklyHours: 13, active: false }
    );
    const dataEmployee = getEmployeeById(1);

    assert.deepStrictEqual(employee, dataEmployee);

    assert.deepStrictEqual(
        employee,
        { id: 1, name: "Victoria", weeklyHours: 13, active: false }
    );
});

test("preserve unchanged fields", () => {
    const employee = updateEmployee(1, { name: "Victoria" });
    const dataEmployee = getEmployeeById(1);

    assert.deepStrictEqual(employee, dataEmployee);

    assert.deepStrictEqual(
        employee,
        { id: 1, name: "Victoria", weeklyHours: 40, active: true }
    );
});

test("handle unknown employee", () => {
    const employee = updateEmployee(999, { active: false });

    assert.strictEqual(employee, undefined);
});


// ======================
// -----DELETE TEST -----
// ======================

test("delete an existing employee", () => {
    // Return true
    assert.strictEqual(deleteEmployee(3), true);

    // Only 4 employees remains
    assert.strictEqual(employees.length, 4);
});

test("remove employee from storage", () => {
    const isDeleted = deleteEmployee(3);

    assert.strictEqual(isDeleted, true);

    // Deleted from storage
    assert.strictEqual(getEmployeeById(3), undefined);

    // Correct id remains
    const listId = employees.map(employee => employee.id);
    
    assert.deepStrictEqual(listId, [ 1, 2, 4, 5 ]);
});

test("handle unknown employee deletion", () => {
    const isDeleted = deleteEmployee(999);

    assert.strictEqual(isDeleted, false);

    assert.strictEqual(employees.length, 5);
});

test("preserve employees when deletion fails", () => {
    const employeesBeforeDeletion = structuredClone(employees);
    const isDeleted = deleteEmployee(99);

    assert.strictEqual(isDeleted, false);
    assert.deepStrictEqual(employees, employeesBeforeDeletion);
});