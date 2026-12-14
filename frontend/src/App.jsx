import { useState, useEffect } from "react";
import axios from "axios";

function App() {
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
            const response = await axios.get(
                "http://localhost:8080/api/employees"
            );
            setEmployees(response.data);
        } catch (err) {
            setError("Failed to load employees");
            console.log(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchEmployees();
    }, []);

  async function searchEmployees() {
    setLoading(true);
    setError("");
    setSearchMessage("");

    try {
      if(searchMode==="name"){
        const response = await axios.get(
            "http://localhost:8080/api/employees",
            {
                params: {
                    search: search
                }
            }
        );
        setEmployees(response.data);
      }
      else{
        const response = await axios.get(
          `http://localhost:8080/api/employees/${search}`,

        );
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

    if (loading) return <h2>Loading employees...</h2>;
  
    return (
        <div>
            <h1>Employees</h1>

            <select       
              value={searchMode}  
              onChange={(e) => setSearchMode(e.target.value)}
            >     {/* select creates a dropdown*/}
              <option value="name">Name / Department</option>
              <option value="id">Employee ID</option>
            </select>

            <input type="text" placeholder={
                                searchMode === "name"
                                ? "Search by name or department..."
                                : "Enter employee ID..."
                              }
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ marginBottom: "20px" }}
                    
            />
            <button onClick = {searchEmployees}>
              Search 
            </button> 

            <button onClick = {clearSearch}>
              Clear
            </button>


            <table border="1" cellPadding="5">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Joining Date</th>
                    </tr>
                </thead>

                <tbody>
                  {employees.length > 0 ? (
                    employees.map((emp) => (
                      <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.firstName}</td>
                        <td>{emp.lastName}</td>
                        <td>{emp.email}</td>
                        <td>{emp.department}</td>
                        <td>{emp.salary}</td>
                        <td>{emp.joiningDate}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7"> {searchMessage|| "No employees found."} </td>   {/* colspan means in all six column display this msg */}
                    </tr>
                  )}
                </tbody>
            </table>
        </div>
    );
}

export default App;
