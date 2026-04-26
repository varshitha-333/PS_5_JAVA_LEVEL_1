package com.honestml.platform.model;

public class TrainingRequest {
    private String datasetName;
    private boolean autoTune;

    public TrainingRequest() {}

    public String getDatasetName() {
        return datasetName;
    }

    public void setDatasetName(String datasetName) {
        this.datasetName = datasetName;
    }

    public boolean isAutoTune() {
        return autoTune;
    }

    public void setAutoTune(boolean autoTune) {
        this.autoTune = autoTune;
    }
}