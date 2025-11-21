package com.example.TaskService.service;

import com.example.TaskService.entity.Task;
import com.example.TaskService.repository.TaskRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository repo;

    public TaskService(TaskRepository repo) {
        this.repo = repo;
    }

    public List<Task> listTasks(String username) {
        if (username == null) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        return repo.findByOwner(username);
    }

    public Task createTask(Task task, String username) {
        if (username == null) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        task.setOwner(username);
        return repo.save(task);
    }

    public Task updateTask(Long id, Task updatedTask, String username) {
        var existing = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        if (!username.equals(existing.getOwner())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        }

        existing.setTitle(updatedTask.getTitle());
        existing.setDescription(updatedTask.getDescription());
        existing.setDone(updatedTask.isDone());

        return repo.save(existing);
    }

    public void deleteTask(Long id, String username) {
        var existing = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        if (!username.equals(existing.getOwner())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        }

        repo.deleteById(id);
    }
}