package com.example.demo.service;

import com.example.demo.model.FoodItem;
import com.example.demo.repository.FoodRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FoodService {

    private final FoodRepository foodRepository;

    // Constructor injection
    public FoodService(FoodRepository foodRepository) {
        this.foodRepository = foodRepository;
    }

    // Get all foods
    public List<FoodItem> getAllFoods() {
        return foodRepository.findAll();
    }

    // Get food by ID
    public Optional<FoodItem> getFoodById(Long id) {
        return foodRepository.findById(id);
    }

    // Add new food
    public FoodItem addFood(FoodItem food) {
        return foodRepository.save(food);
    }

    // Update existing food
    public FoodItem updateFood(Long id, FoodItem foodDetails) {
        FoodItem food = foodRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Food not found with id " + id));
        food.setName(foodDetails.getName());
        food.setPrice(foodDetails.getPrice());
        food.setDescription(foodDetails.getDescription());
        return foodRepository.save(food);
    }

    // Delete food
    public void deleteFood(Long id) {
        foodRepository.deleteById(id);
    }
}
