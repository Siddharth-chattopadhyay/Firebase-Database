import NavigationBar from "./components/Navigationbar";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import { useDispatch, useSelector } from "react-redux";
import { setEmployeeA, removeEmployeeA, syncEmployeesA } from "./features/employeeApiSlice";
import Addemployee from "./pages/Addemployee";
import { useEffect } from "react";

function App() {
  const employees = useSelector(state => state.employees);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(syncEmployeesA());
  }, []);

  return (
    <>
      <NavigationBar/>
      <Routes>
        <Route path="/" element={<Dashboard dispatch={dispatch} data={employees.employees}/>}/>
        <Route path="/addemployee" element={<Addemployee dispatch={dispatch} data={employees.employees}/>}/>
        <Route path="/editemployee/:id" element={<Addemployee dispatch={dispatch} data={employees.employees}/>}/>
      </Routes>
    </>
  )
}

export default App
