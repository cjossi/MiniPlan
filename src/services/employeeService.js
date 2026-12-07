// ----employeeService.js-----

// Import
import { employees } from "../data/employees.js";

// Get all employees
export function getAllEmployees() {
    return [...employees];
}

// Get all active employees
export function getActiveEmployees() {
    return employees.filter(employee => employee.active);
}

// Get all inactive employees
export function getInactiveEmployees() {
    return employees.filter(
        employee => employee.active === false
    );
}

// Get all full-time employees (40 hours)
export function getFullTimeEmployees() {
    return employees.filter(
        employee => employee.weeklyHours === 40
    );
}

// Get total working hours of active employees (reduce)
export function getTotalActiveHours() {
    return getActiveEmployees().reduce(
        (sum, employee) => sum + employee.weeklyHours, 0
    );

}

// Get employee by id (find)
export function getEmployeeById(id) {
    return employees.find(employee => employee.id === id);
}

// Create an employee
export function createEmployee(name, weeklyHours, active) {
    // Generate unique id
    // Check greatest id on the table
    const ids = employees.map(employee => employee.id);

    let newId;

    // Check if id is empty
    if(ids.length < 1) {
        newId = 1;
    } else {
        newId = Math.max(...ids) + 1;
    }

    // Create new employee
    const newEmployee = {id: newId, name, weeklyHours, active};

    // Add the object to the table "employees"
    employees.push(newEmployee);

    // Return the created object
    return newEmployee;
}

// Update an employee
export function updateEmployee(id, updates) {
    const employee = getEmployeeById(id);

    // Check if the employee exists
    if (typeof employee === "undefined") {
        return undefined;
    }

    // Update name
    if (updates.name !== undefined) {
        employee.name = updates.name;
    }

    // Update weekly hours
    if (updates.weeklyHours !== undefined) {
        employee.weeklyHours = updates.weeklyHours;
    }

    // Update activity
    if (updates.active !== undefined) {
        employee.active = updates.active;
    }

    return employee;
}

// Delete an employee
export function deleteEmployee(id) {
    // Find the index of the employee
    const employeeIndex = employees.findIndex(employee => employee.id === id);

    // Check if the employee exists
    if (employeeIndex === -1) {
        return false;
    }

    // Delete the employee
    employees.splice(employeeIndex, 1);

    return true;
}