package com.acme.backend.config;

import com.acme.backend.entity.Employee;
import com.acme.backend.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;

import java.util.List;
@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {
    private final EmployeeRepository employeeRepository;

    @Override
    public void run(String... args) throws Exception {
        if (employeeRepository.count() == 0) {
            Employee emp1 = Employee.builder()
                    .firstName("Nensi")
                    .lastName("Patel")
                    .email("nensi@acme.com")
                    .phone("9876543210")
                    .department("Engineering")
                    .salary(new BigDecimal("90000"))
                    .joiningDate(LocalDate.of(2024, 1, 15))
                    .build();

            Employee emp2 = Employee.builder()
                    .firstName("Aryan")
                    .lastName("Patel")
                    .email("aryan@acme.com")
                    .phone("9384983401")
                    .department("Finance")
                    .salary(new BigDecimal("55000"))
                    .joiningDate(LocalDate.of(2022, 10, 1))
                    .build();

            Employee emp3 = Employee.builder()
                    .firstName("Pratham")
                    .lastName("Panchal")
                    .email("prathm@acme.com")
                    .phone("9537299579")
                    .department("HR")
                    .salary(new BigDecimal("88000"))
                    .joiningDate(LocalDate.of(2025, 6, 24))
                    .build();

            employeeRepository.saveAll(List.of(emp1, emp2, emp3));

        }
    }
}
