import { useState, useEffect } from "react";
import axios from "axios";
import "../App.css";
import {Link,useNavigate } from "react-router-dom";


function EmployeeList() {

    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("");
    const [appliedSearch, setAppliedSearch] = useState("");
    const [appliedDepartment, setAppliedDepartment] = useState("");
    const [searchMessage, setSearchMessage] = useState("");

    
    useEffect(() => {
    let ignore = false;

    async function fetchEmployees() {
        try {
            const response = await axios.get(
                "http://localhost:8080/api/employees"
            );

            if (!ignore) {
                setEmployees(response.data);
            }
        } catch (err) {
            if (!ignore) {
                setError("Unable to load employees. Please check your server connection and try again.");
                console.log(err);
            }
        } finally {
            if (!ignore) {
                setLoading(false);
            }
        }
    }

    fetchEmployees();
    return () => {
        ignore = true; };
    }, []);

    const filteredEmployees = employees.filter((emp) => {
        const matchesDepartment = appliedDepartment === "" ||
            emp.department === appliedDepartment;

        const matchesSearch = appliedSearch === ""
            ? true
            : /^\d+$/.test(appliedSearch)
                ? String(emp.id) === appliedSearch
                : `${emp.firstName} ${emp.lastName}`
                    .toLowerCase()
                    .includes(appliedSearch.toLowerCase());

        return matchesDepartment && matchesSearch;
    })

    .sort((a, b) => {

    // No text search: sort by employee ID
    if (appliedSearch === "") {
        return a.id - b.id;
    }

    // Numeric search: exact ID matching is already handled
    if (/^\d+$/.test(appliedSearch)) {
        return a.id - b.id;
    }

    // Text search: sort by matching character position
    const searchText = appliedSearch.toLowerCase();

    const nameA = `${a.firstName} ${a.lastName}`.toLowerCase();
    const nameB = `${b.firstName} ${b.lastName}`.toLowerCase();

    const positionA = nameA.indexOf(searchText);
    const positionB = nameB.indexOf(searchText);

    if (positionA !== positionB) {
        return positionA - positionB;
    }

    return nameA.localeCompare(nameB);
});


    async function searchEmployees() {
    setSearchMessage("");
    setError("");

    setAppliedSearch(search.trim());
    setAppliedDepartment(department);
}



    async function clearSearch() {
    setSearch("");
    setDepartment("");
    setAppliedSearch("");
    setAppliedDepartment("");
    setSearchMessage("");
    setError("");
}

  async function deleteEmployee(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this employee?");
    if(!confirmDelete) //means if false(cancel) then return
      return;
    try{
      await axios.delete( `http://localhost:8080/api/employees/${id}`);
      setEmployees(employees.filter((emp) => emp.id !== id));
    } catch(err){
      console.log(err);
      setError("Failed to delete employee.");
    }
  }

function editEmployee(id) {
    navigate(`/employees/edit/${id}`);
}

    if (loading) return <h2>Loading employees...</h2>;
    if(error) return <h2> {error}</h2>;
  
    return (
        <div className="app-container">
            <h1 className= "page-title">Employees</h1>

            <Link to="/employees/new" className="add-button">
                + Add Employee </Link>

            <div className="search-section">

              <input className="search-input"
                type="text"
                placeholder="Search by employee name or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}   />

              <select  className="search-mode"
                value={department}
                onChange={(e) => {
                  const selectedDepartment = e.target.value;
                  setDepartment(selectedDepartment);
                  setAppliedDepartment(selectedDepartment);  }}  >

                <option value="">All Departments</option>
                <option value="Engineering">Engineering</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Sales">Sales</option>
                <option value="Marketing">Marketing</option>
                <option value="Operations">Operations</option>
             </select>

              <button className="search-button" onClick={searchEmployees}>
                 Search
              </button>

              <button className="clear-button" onClick={clearSearch}>
                 Clear
              </button>

            </div>


              
            <div className="table-container">
            <table className="employee-table">
                <thead className="table-header">
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Phone no.</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Joining Date</th>
                        <th colSpan="2">Actions</th>
                    </tr>
                </thead>

                <tbody className="table-body" >
                  {filteredEmployees.length > 0 ? (
                    filteredEmployees.map((emp) => (
                      <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.firstName}</td>
                        <td>{emp.lastName}</td>
                        <td>{emp.email}</td>
                        <td>{emp.phone ? emp.phone : "-"}</td>
                        <td>{emp.department}</td>
                        <td>₹{emp.salary.toLocaleString("en-IN")}</td>
                        <td>
                            {emp.joiningDate
                                ? new Date(emp.joiningDate).toLocaleDateString("en-IN", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric" })
                                : "-"}
                        </td>
                        <td><button className="delete-button " onClick={() => deleteEmployee(emp.id)}> Delete</button></td>
                        <td><button className="edit-button " onClick={() => editEmployee(emp.id)}> Edit </button> </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8"> {searchMessage|| "No employees found."} </td>   {/* colspan means in all 7 column display this msg */}
                    </tr>
                  )}
                </tbody>
            </table>
            </div>
        </div>
    );
}

export default EmployeeList;
