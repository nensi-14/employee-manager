package com.acme.backend.dto;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeRequestDTO {
    @NotBlank    //used for string
    @Size(max=50)
    private String firstName;
    @NotBlank
    @Size(max=50)
    private String lastName;
    @NotBlank
    @Email
    private String email;
    @Pattern(regexp = "^$|^\\d{10}$")  //^$ nul start ^ nd end of string $
    private String phone;              //in or part checks exactly 10 digits from start to end of string
    @NotBlank
    @Pattern(regexp="Engineering|HR|Finance|Sales|Marketing|Operations")
    private String department;
    @NotNull   // used for numbers
    @Positive
    private BigDecimal salary;
    @PastOrPresent
    private LocalDate joiningDate;
}
