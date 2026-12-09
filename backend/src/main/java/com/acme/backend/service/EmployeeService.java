package com.acme.backend.service;

import com.acme.backend.dto.EmployeeRequestDTO;
import com.acme.backend.dto.EmployeeResponseDTO;
import com.acme.backend.entity.Employee;
import com.acme.backend.exception.EmailAlreadyExistsException;
import com.acme.backend.exception.EmployeeNotFoundException;
import com.acme.backend.exception.SalaryGreaterThanNotFoundException;
import com.acme.backend.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    private EmployeeResponseDTO mapToResponseDTO(Employee emp) {
        EmployeeResponseDTO dto = new EmployeeResponseDTO();
        dto.setId(emp.getId());
        dto.setFirstName(emp.getFirstName());
        dto.setLastName(emp.getLastName());
        dto.setEmail(emp.getEmail());
        dto.setPhone(emp.getPhone());
        dto.setDepartment(emp.getDepartment());
        dto.setSalary(emp.getSalary());
        dto.setJoiningDate(emp.getJoiningDate());
        dto.setCreatedAt(emp.getCreatedAt());
        dto.setUpdatedAt(emp.getUpdatedAt());
        return dto;
    }

    // adding a new emp
    public EmployeeResponseDTO createEmployee(EmployeeRequestDTO request) {
        Employee emp = new Employee();
        emp.setFirstName(request.getFirstName());
        emp.setLastName(request.getLastName());

        if(employeeRepository.existsByEmail(request.getEmail())){
            throw new EmailAlreadyExistsException("Email already exists");
        }
        emp.setEmail(request.getEmail());

        emp.setPhone(request.getPhone());
        emp.setDepartment(request.getDepartment());
        emp.setSalary(request.getSalary());
        emp.setJoiningDate(request.getJoiningDate());

        Employee savedEmp = employeeRepository.save(emp);
        return mapToResponseDTO(savedEmp);
    }

    //1. if nothing is given in search means it is asking for all employee details
    //in the result list we are sending the result to dto that will be shown to user
    public List<EmployeeResponseDTO> getAllEmployees(String search) {
        List<Employee> employees;

        if (search == null || search.isBlank()) {
            employees = employeeRepository.findAll();
        } else {
            employees = employeeRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrDepartmentContainingIgnoreCase(
                    search, search, search
            );
        }

        List<EmployeeResponseDTO> resultList = new ArrayList<>();
        for (Employee emp : employees) {
            EmployeeResponseDTO dto = mapToResponseDTO(emp);
            resultList.add(dto);
        }
        return resultList;
    }

    //2. if smth given in search then it will send those details eg searching through ID
    public EmployeeResponseDTO getEmployeeById(Long id) {
        Employee emp = employeeRepository.findById(id).orElseThrow(() -> new EmployeeNotFoundException("Employee not found with id " + id));
        return mapToResponseDTO(emp);
    }

    //3 finding emp details if we have searched for find emp with salary greater than...
    public List<EmployeeResponseDTO> getEmployeeHavingSalGreaterThan(BigDecimal salary){
        List<Employee> employees = employeeRepository.findBySalaryGreaterThan(salary);
        if (employees.isEmpty()) {
            throw new SalaryGreaterThanNotFoundException(
                    "No employee found with salary greater than " + salary
            );
        }
        List<EmployeeResponseDTO> resultList = new ArrayList<>();
        for (Employee emp : employees) {
            EmployeeResponseDTO dto = mapToResponseDTO(emp);
            resultList.add(dto);
        }
        return resultList;
    }

    //Updating employee
    public EmployeeResponseDTO updateEmployee(Long id, EmployeeRequestDTO request) {
        Employee emp = employeeRepository.findById(id).orElseThrow(() -> new EmployeeNotFoundException("Employee not found with id " + id));

        emp.setFirstName(request.getFirstName());
        emp.setLastName(request.getLastName());

        if(employeeRepository.existsByEmailAndIdNot(request.getEmail(), id)){
            throw new EmailAlreadyExistsException("Another employee already has this email");
        }
        emp.setEmail(request.getEmail());

        emp.setPhone(request.getPhone());
        emp.setDepartment(request.getDepartment());
        emp.setSalary(request.getSalary());
        emp.setJoiningDate(request.getJoiningDate());

        Employee updatedEmp = employeeRepository.save(emp);
        return mapToResponseDTO(updatedEmp);
    }

    //deleting employee
    public void deleteEmployee(Long id) {
        Employee emp = employeeRepository.findById(id).orElseThrow(() -> new EmployeeNotFoundException("Employee not found with id " + id));
        employeeRepository.delete(emp);
    }

}