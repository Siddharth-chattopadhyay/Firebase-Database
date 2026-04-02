import employees from "./features/employeeApiSlice";
import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
    "reducer": {
        employees
    }
})