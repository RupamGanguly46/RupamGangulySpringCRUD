package com.example.testProject.controller;

import com.example.testProject.entity.Student;
import com.example.testProject.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @PostMapping
    public ResponseEntity<String> createStudent(@RequestBody Student student) {
        int result = studentService.createStudent(student);
        if (result > 0) {
            return new ResponseEntity<>("Student created successfully.", HttpStatus.CREATED);
        }
        return new ResponseEntity<>("Failed to create student.", HttpStatus.BAD_REQUEST);
    }

    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        List<Student> students = studentService.getAllStudents();
        return new ResponseEntity<>(students, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Integer id) {
        Student student = studentService.getStudentById(id);
        if (student != null) {
            return new ResponseEntity<>(student, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> updateStudent(@PathVariable Integer id, @RequestBody Student student) {
        int result = studentService.updateStudent(id, student);
        if (result > 0) {
            return new ResponseEntity<>("Student updated successfully.", HttpStatus.OK);
        }
        return new ResponseEntity<>("Student not found or failed to update.", HttpStatus.BAD_REQUEST);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Integer id) {
        int result = studentService.deleteStudent(id);
        if (result > 0) {
            return new ResponseEntity<>("Student deleted successfully.", HttpStatus.OK);
        }
        return new ResponseEntity<>("Student not found or failed to delete.", HttpStatus.BAD_REQUEST);
    }
}
