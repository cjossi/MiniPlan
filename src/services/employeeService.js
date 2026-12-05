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