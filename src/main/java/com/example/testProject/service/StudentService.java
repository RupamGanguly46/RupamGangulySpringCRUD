package com.example.testProject.service;

import com.example.testProject.entity.Student;
import java.util.List;

public interface StudentService {
    int createStudent(Student student);
    List<Student> getAllStudents();
    Student getStudentById(Integer id);
    int updateStudent(Integer id, Student student);
    int deleteStudent(Integer id);
}
