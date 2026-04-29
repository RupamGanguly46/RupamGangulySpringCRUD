package com.example.testProject.service;

import com.example.testProject.entity.Student;
import com.example.testProject.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;

    public StudentServiceImpl(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public int createStudent(Student student) {
        return studentRepository.save(student);
    }

    @Override
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @Override
    public Student getStudentById(Integer id) {
        return studentRepository.findById(id).orElse(null);
    }

    @Override
    public int updateStudent(Integer id, Student student) {
        student.setId(id);
        return studentRepository.update(student);
    }

    @Override
    public int deleteStudent(Integer id) {
        return studentRepository.deleteById(id);
    }
}
