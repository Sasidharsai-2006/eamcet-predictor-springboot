package com.example.firstspringproject.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class PredictionRequest {

    @NotNull(message = "Rank is required")
    @Min(value = 1, message = "Rank must be greater than 0")
    private Integer rank;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Gender is required")
    private String gender;

    private String branch = "All";
    private String district = "All";
    private String collegeType = "All";

    // Constructors
    public PredictionRequest() {
    }

    public PredictionRequest(Integer rank, String category, String gender, String branch, String district, String collegeType) {
        this.rank = rank;
        this.category = category;
        this.gender = gender;
        this.branch = branch != null ? branch : "All";
        this.district = district != null ? district : "All";
        this.collegeType = collegeType != null ? collegeType : "All";
    }

    // Getters and Setters
    public Integer getRank() { return rank; }
    public void setRank(Integer rank) { this.rank = rank; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public String getBranch() { return branch; }
    public void setBranch(String branch) { this.branch = branch != null ? branch : "All"; }

    public String getDistrict() { return district; }
    public void setDistrict(String district) { this.district = district != null ? district : "All"; }

    public String getCollegeType() { return collegeType; }
    public void setCollegeType(String collegeType) { this.collegeType = collegeType != null ? collegeType : "All"; }
}
