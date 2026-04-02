import db, { InitializeFirebaseControl } from "../firebase/init";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
const DBName = "Employee";

export const EmployeeControl = new InitializeFirebaseControl(db, DBName);

export const setEmployee = createAsyncThunk("employees/setemployee", async ({id, name, email, phone, department}) => {
    const data = {name, email, phone, department};
    EmployeeControl.setProperty(id, data);
    return {id, ...data};
});

export const removeEmployee = createAsyncThunk("employees/removeemployee", async (id) => {
    await EmployeeControl.removeProperty(id);
    return id;
});

export const syncEmployees = createAsyncThunk("employees/syncemployees", async (val, a) => {
    return val ?? await EmployeeControl.getIdProperties();
});

const employeeSlice = createSlice({
    "name": "employees",
    "initialState": {
        employees: {
            data: {},
            isLoading: false,
            isFailure: false
        }
    },
    "reducers": {},
    "extraReducers": (builder) => {
        builder
        .addCase(syncEmployees.pending, (state) => {
            state.employees.isLoading = true;
            state.employees.isFailure = false;
        })
        .addCase(syncEmployees.rejected, (state) => {
            state.employees.isLoading = false;
            state.employees.isFailure = true;
        })
        .addCase(syncEmployees.fulfilled, (state, action) => {
            state.employees.isLoading = false;
            state.employees.data = action.payload;
        })
        .addCase(setEmployee.fulfilled, (state, action) => {
            state.employees.data[action.payload.id] = {
                name: action.payload.name,
                email: action.payload.email,
                phone: action.payload.phone,
                department: action.payload.department
            }
        })
        .addCase(removeEmployee.fulfilled, (state, action) => {
            delete state.employees.data[action.payload];
        })
    }
});

export function setEmployeeA(id, name, email, phone, department) {
    return setEmployee({id, name, email, phone, department});
}

export function removeEmployeeA(id) {
    return removeEmployee(id);
}

export function syncEmployeesA(val) {
    return syncEmployees(val);
}

export default employeeSlice.reducer;

EmployeeControl.onChange((val) => syncEmployeesA(val));