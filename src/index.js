// -----index.js-----

// Import
import { 
    getAllEmployees, 
    getActiveEmployees,
    getFullTimeEmployees,
    getTotalActiveHours,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee
    } from "./services/employeeService.js";

// Format the employees names
function formatEmployeeNames(employees) {
    return employees.map(employee => employee.name).join(", ");
}

// Print all employees' names
console.log(
    `All employees:\n${formatEmployeeNames(getAllEmployees())}`
);

// Print all active employees' names
console.log(
    `Active employees:\n${formatEmployeeNames(getActiveEmployees())}`
);

// Print all full-time employees' name (40 hours)
console.log(
    `Full-time employees:\n${formatEmployeeNames(getFullTimeEmployees())}`
);

// Print the total working hours of active employees (reduce)
console.log(
    `Total active weekly hours:\n${getTotalActiveHours()}`
);

// Print the employee's name from its id
function printEmployeeName(id) {
    const employee = getEmployeeById(id);
    if (employee !== undefined) {
        console.log(
        `Employee with ID ${id}:\n${employee.name}`
        )
    } else {
        console.log(
            `No employee with ID ${id} found.`
        )
    }
}

// Print employee with id = 3
printEmployeeName(3);

// Print employee with id = 999
printEmployeeName(999);

// Create new employee
console.log(
    "New employee created:",
    createEmployee("Emma", 32, true)
);

// Update employee
console.log(
    "Employee with id 1 has been updated",
    updateEmployee(1, { name: "alicehehehe", weeklyHours: 32, active: false })
);

// Delete employee
console.log(
    "Employee with id 1 has been deleted",
    deleteEmployee(1)
);