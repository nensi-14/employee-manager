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
    const [searchMode, setSearchMode] = useState("name");
    const [searchMessage, setSearchMessage] = useState("");

    async function fetchEmployees() {
        setLoading(true);
        setError("");

        try {
            const response = await axios.get( "http://localhost:8080/api/employees" );
            setEmployees(response.data);
        } catch (err) {
            setError("Unable to load employees. Please check your server connection and try again.");
            console.log(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
      fetchEmployees();
    }, []);

  async function searchEmployees() {
    setError("");
    setSearchMessage("");

    const trimmedSearch = search.trim();

    if (trimmedSearch === "") {
        setEmployees([]);
        setSearchMessage("Please enter something to search.");
        return; }

    if(searchMode === "name" && /^\d+$/.test(trimmedSearch)) {
        setEmployees([]);
        setSearchMessage("Please enter a name or department using letters.");
        return; }

    if (searchMode === "id" && !/^[1-9]\d*$/.test(trimmedSearch)) {
      setEmployees([]);
    setSearchMessage("Please enter a valid positive employee ID.");
    return; }

    setLoading(true);

    try {
      if(searchMode==="name"){
        const response = await axios.get( "http://localhost:8080/api/employees", { params: { search: trimmedSearch}} );
        setEmployees(response.data);
      }
      else{
        const response = await axios.get( `http://localhost:8080/api/employees/${trimmedSearch}` );
        setEmployees([response.data]);
      }
    } 
    catch(err) {
      if(err.response?.status === 404) {
        setSearchMessage("No employee record found.");
        setEmployees([]); }
      else{
        setError("Failed to search employees");
        console.log(err); }
    }
     finally {
        setLoading(false);
    }
  }

  async function clearSearch(){
    setSearch("");        {/* will make that search box empty*/}
    setSearchMode("name");
    setSearchMessage("");
    setError("");
    fetchEmployees();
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

            <div className= "search-section">

            <select className ="search-mode"      
              value={searchMode}  
              onChange={(e) => setSearchMode(e.target.value)}
            >  
               {/* select creates a dropdown*/}

              <option value="name">Name / Department</option>
              <option value="id">Employee ID</option>
            </select>
          
            <input className ="search-input" type="text" placeholder={
                                searchMode === "name"
                                ? "Search by name or department..."
                                : "Enter employee ID..." }
                    value={search}
                    onChange={(e) => setSearch(e.target.value)} />

            <button className="search-button" onClick = {searchEmployees}> Search  </button> 

            <button className="clear-button" onClick = {clearSearch}>  Clear </button>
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
                  {employees.length > 0 ? (
                    employees.map((emp) => (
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
