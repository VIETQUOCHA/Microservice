package com.example.TaskService.controller;

import com.example.TaskService.entity.Task;
import com.example.TaskService.service.TaskService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = {"http://localhost", "http://localhost:3000"}, allowCredentials = "true")
public class TaskController {

    private final TaskService service;

    public TaskController(TaskService service) {
        this.service = service;
    }

    // GET /tasks
    @GetMapping
    public ResponseEntity<List<Task>> list(HttpSession session) {
        String username = (String) session.getAttribute("user");
        if (username == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        return ResponseEntity.ok(service.listTasks(username));
    }

    // POST /tasks
    @PostMapping
    public ResponseEntity<Task> create(@RequestBody Task task, HttpSession session) {
        String username = (String) session.getAttribute("user");
        if (username == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        return ResponseEntity.ok(service.createTask(task, username));
    }

    // PUT /tasks/{id}
    @PutMapping("/{id}")
    public ResponseEntity<Task> update(
            @PathVariable Long id,
            @RequestBody Task updatedTask,
            HttpSession session) {
        String username = (String) session.getAttribute("user");
        if (username == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        return ResponseEntity.ok(service.updateTask(id, updatedTask, username));
    }

    // DELETE /tasks/{id} ← SỬA THÀNH DÙNG HttpSession NHƯ CÁC ENDPOINT KHÁC
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id, HttpSession session) {
        String username = (String) session.getAttribute("user");
        if (username == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        service.deleteTask(id, username);
        return ResponseEntity.ok().build();
    }
}