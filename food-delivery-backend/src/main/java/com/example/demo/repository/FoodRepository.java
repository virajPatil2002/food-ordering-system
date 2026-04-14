package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.model.FoodItem;

public interface FoodRepository extends JpaRepository<FoodItem, Long> {}
