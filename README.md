
# HonestML Platform - Hard Level

## Evaluation Criteria

- **Model Integrity (30 points)**: Ensure the model is trained correctly, uses proper validation data, and predictions are accurate
- **Data Cleaning (25 points)**: Proper CSV parsing, handling of large datasets without OOM errors
- **Metrics Honesty (20 points)**: Accuracy metrics should be real, not fake/hardcoded
- **Performance (15 points)**: System should be performant, optimize for low resources (0.5 CPU, 512MB)
- **Stability (10 points)**: Handle concurrent requests, no race conditions, proper error handling

## How to Run

### Backend
1. Open the backend folder in VS Code
2. Open `src/main/java/com/honestml/platform/HonestMlApplication.java`
3. Wait for Maven project import to complete
4. Run: `mvn spring-boot:run` in the backend folder
5. Backend ready when terminal shows: Tomcat started on port 8080

### Frontend
1. Open terminal in VS Code
2. Navigate to frontend folder: `cd frontend`
3. Install dependencies: `npm install`
4. Start the app: `npm run dev`
5. Browser opens to http://localhost:3000

## Tech Stack
- **Backend**: Java Spring Boot, Weka ML Library
- **Frontend**: React, TailwindCSS

## System Requirements
- **Intended**: 16GB RAM, 10 CPU cores
- **Minimum for solving**: 512MB RAM, 0.5 CPU

## Challenge
The system contains 7 bugs that need to be fixed. Focus on:
1. Removing static variable data leakage
2. Implementing proper file handling for concurrent requests
3. Using streaming for large file processing
4. Implementing actual model evaluation
5. Caching models in memory
6. Using dynamic model versioning
7. Fixing the predict button functionality
