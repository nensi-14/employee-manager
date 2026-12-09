package com.acme.backend.exception;

public class SalaryGreaterThanNotFoundException extends RuntimeException{
    public SalaryGreaterThanNotFoundException(String msg){
        super(msg);
    }
}
