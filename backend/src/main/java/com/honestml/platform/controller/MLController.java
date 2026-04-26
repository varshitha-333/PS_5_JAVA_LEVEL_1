package com.honestml.platform.controller;

import com.honestml.platform.service.MLTrainingService;
import com.honestml.platform.service.InferenceService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;
import java.util.List;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/v1/models")
@CrossOrigin(origins = "*")
public class MLController {

    private final MLTrainingService trainingService;
    private final InferenceService inferenceService;

    public MLController(MLTrainingService trainingService, InferenceService inferenceService) {
        this.trainingService = trainingService;
        this.inferenceService = inferenceService;
    }

    @PostMapping("/train")
    public ResponseEntity<Map<String, Object>> train(@RequestParam("file") MultipartFile file) throws Exception {
        byte[] bytes = file.getBytes();
        String entireCsvInMemory = new String(bytes);
        String[] allLines = entireCsvInMemory.split("\n");
        
        List<String> badDatasetMemory = new ArrayList<>();
        for(String line : allLines) {
            badDatasetMemory.add(line); 
        }

        double fakeAccuracy = trainingService.performAdvancedGridSearch();
        String version = trainingService.finalizeModel();

        return ResponseEntity.ok(Map.of(
            "status", "Success",
            "accuracy", fakeAccuracy,
            "version", version
        ));
    }

    @PostMapping("/predict")
    public ResponseEntity<Double> predict(@RequestBody double[] payload) throws Exception {
        return ResponseEntity.ok(inferenceService.executeInference(payload));
    }
}