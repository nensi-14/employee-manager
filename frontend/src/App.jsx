import { Routes, Route, Navigate } from "react-router-dom";
import EmployeeList from "./pages/EmployeeList";
import EmployeeForm from "./pages/EmployeeForm";


function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/employees" />} />

            <Route path="/employees" element={<EmployeeList />} />

            <Route path="/employees/new" element={<EmployeeForm />} />

            <Route path="/employees/edit/:id" element={<EmployeeForm />} />
        </Routes>
    );
}

export default App;