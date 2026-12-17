import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../App.css";

function EmployeeForm() {
  const navigate = useNavigate();
  const {id}  = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    salary: "",
    joiningDate: ""  });
    const [errors, setErrors] = useState({});

    useEffect(() => { if (isEdit) 
                        fetchEmployee(); }, [id]);

    async function fetchEmployee() {
            try {
            const response = await axios.get( `http://localhost:8080/api/employees/${id}` );

            setFormData({
                firstName: response.data.firstName,
                lastName: response.data.lastName,
                email: response.data.email,
                phone: response.data.phone || "",
                department: response.data.department,
                salary: response.data.salary,
                joiningDate: response.data.joiningDate || ""  });
            } 
            catch (error) {
                console.error("Error fetching employee:", error); }
        }

    function handleChange(e) {
        const {name, value} = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    function validateForm() {
        const newErrors = {};

        if(!formData.firstName.trim()) 
            newErrors.firstName = "First name is required";
        else if(formData.firstName.length > 50)
            newErrors.firstName = "Maximum 50 characters allowed";
  
        if(!formData.lastName.trim()) 
            newErrors.lastName = "Last name is required";
        else if(formData.lastName.length > 50) 
            newErrors.lastName = "Maximum 50 characters allowed";
  
        if(!formData.email.trim()) 
            newErrors.email = "Email is required";
        else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) 
            newErrors.email = "Enter a valid email";
        
        if(formData.phone && !/^\d{10}$/.test(formData.phone))
            newErrors.phone = "Exactly 10 digits are required";

        const validDepartments = [ "Engineering", "HR", "Finance", "Sales", "Marketing", "Operations" ];
        if(!validDepartments.includes(formData.department))
            newErrors.department= "Please select a valid department";

        if(formData.salary==="")
            newErrors.salary= "Salary is required";
        else if(!Number.isFinite(Number(formData.salary)) || Number(formData.salary) <= 0)
            newErrors.salary= "Salary must be greater than 0";

        if (formData.joiningDate) {
            const today = new Date();
            const todayString =`${today.getFullYear()}-${String(today.getMonth() + 1)
                .padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
            if (formData.joiningDate > todayString) 
                newErrors.joiningDate = "Joining date cannot be in the future";
        }

        return newErrors;
    }


    async function handleSubmit(e) {
        e.preventDefault();

        const validationErrors = validateForm();
        setErrors(validationErrors);
        if(Object.keys(validationErrors).length > 0) 
            return;

        try{
            if(isEdit)
                await axios.put(`http://localhost:8080/api/employees/${id}`, formData );
            else
                await axios.post( "http://localhost:8080/api/employees", formData );
    
        navigate("/employees");
        } 

        catch (error) {
            console.error("Error saving employee:", error);
            const responseData = error.response?.data;

            if(responseData?.fieldErrors) 
                setErrors(responseData.fieldErrors);
            else if(error.response?.status === 409) {
                setErrors({
                email: responseData?.message || "Email already exists" });
                } 
            else {
                setErrors({
                general: responseData?.message || "Something went wrong. Please try again." });
            }
        }
    }   

    return(
    <div>
        <h1>{isEdit ? "Edit Employee" : "Add Employee"}</h1>
        {errors.general && ( <p className="error">{errors.general}</p> )}
        <form onSubmit={handleSubmit} >
            <div>
                <label>First Name</label>
                <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}  />
                    {errors.firstName && ( <p className="error">{errors.firstName}</p> )}    
            </div>

            <div>
                <label>Last Name</label>
                <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}  />
                    {errors.lastName && ( <p className="error">{errors.lastName}</p> )} 
            </div>

            <div>
                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}  />
                    {errors.email && ( <p className="error">{errors.email}</p> )} 
            </div>
            
            <div>
                <label>Phone</label>
                <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}  />
                    {errors.phone && ( <p className="error">{errors.phone}</p> )} 
            </div>

            <div>
                <label>Department</label>
                <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}  >
            
                <option value="">Select Department</option>
                <option value="Engineering">Engineering</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Sales">Sales</option>
                <option value="Marketing">Marketing</option>
                <option value="Operations">Operations</option>
                </select>
                {errors.department && ( <p className="error">{errors.department}</p> )} 
            </div>

             <div>
                <label>Salary</label>
                <input
                    type="number"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}  />
                    {errors.salary && ( <p className="error">{errors.salary}</p> )} 
            </div>

            <div>
                <label>Joining Date</label>
                <input
                    type="date"
                    name="joiningDate"
                    value={formData.joiningDate}
                    onChange={handleChange}  />
                    {errors.joiningDate && ( <p className="error">{errors.joiningDate}</p> )} 
            </div>

            <button type="submit">
                {isEdit ? "Update Employee" : "Add Employee"}
            </button>

            <button type="button" onClick={() => navigate("/employees")}>
                Cancel   </button>

        </form>
    </div>

  );
}

export default EmployeeForm;