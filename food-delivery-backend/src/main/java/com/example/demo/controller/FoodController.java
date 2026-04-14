package com.example.demo.controller;

import com.example.demo.model.FoodItem;
import com.example.demo.model.FoodItem;
import com.example.demo.service.FoodService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
@CrossOrigin(origins = "http://localhost:5174") // allow requests from your React dev server
public class FoodController {
    private final FoodService foodService;

    public FoodController(FoodService foodService) {
        this.foodService = foodService;
    }

    @GetMapping
    public List<FoodItem> getAllFoods() {
        return foodService.getAllFoods();
    }

    @GetMapping("/{id}")
    public FoodItem getFood(@PathVariable Long id) {
        return foodService.getFoodById(id).orElse(null);
    }

    @PostMapping
    public FoodItem createFood(@RequestBody FoodItem food) {
        return foodService.addFood(food);
    }

    @PutMapping("/{id}")
    public FoodItem updateFood(@PathVariable Long id, @RequestBody FoodItem food) {
        return foodService.updateFood(id, food);
    }

    @DeleteMapping("/{id}")
    public void deleteFood(@PathVariable Long id) {
        foodService.deleteFood(id);
    }
}
