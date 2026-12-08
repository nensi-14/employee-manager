package com.acme.backend.repository;

import com.acme.backend.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    List<Employee> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrDepartmentContainingIgnoreCase(
            String firstName, String lastName, String department
    );

    List<Employee> findBySalaryGreaterThan(BigDecimal minSalary);

    boolean existsByEmail(String Email);

    List<Employee> findByDepartmentContainingIgnoreCase( String department);

    List<Employee> findByJoiningDateGreaterThan(LocalDate date);

    List<Employee> findBySalaryBetween( BigDecimal min, BigDecimal max );
}
