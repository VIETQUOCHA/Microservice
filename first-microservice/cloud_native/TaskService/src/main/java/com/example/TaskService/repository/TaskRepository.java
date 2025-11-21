package com.example.TaskService.repository;

import com.example.TaskService.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task,Long> {
    List<Task> findByOwner(String owner);
}
