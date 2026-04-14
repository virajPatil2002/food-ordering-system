package com.example.demo.controller;

import com.example.demo.model.Order;
import com.example.demo.repository.OrderRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5174")
public class OrderController {

    private final OrderRepository repo;

    public OrderController(OrderRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Order> getAllOrders() {
        return repo.findAll();
    }

    @PostMapping
    public Order placeOrder(@RequestBody Order order) {
        order.setStatus("Preparing"); // default status
        return repo.save(order);
    }

    @PutMapping("/{id}")
    public Order updateStatus(@PathVariable Long id, @RequestBody Order order) {
        Order existing = repo.findById(id).orElseThrow();
        existing.setStatus(order.getStatus());
        return repo.save(existing);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteOrder(@PathVariable Long id) {

        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repo.deleteById(id);
        return ResponseEntity.ok("Deleted successfully");
    }
}
