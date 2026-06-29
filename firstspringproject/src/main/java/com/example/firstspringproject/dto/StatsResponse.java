package com.example.firstspringproject.dto;

import java.util.Map;

public class StatsResponse {
    private long totalColleges;
    private long totalBranches;
    private Map<String, Long> districtDistribution;
    private Map<String, Long> branchDistribution;

    // Constructors
    public StatsResponse() {
    }

    public StatsResponse(long totalColleges, long totalBranches,
                         Map<String, Long> districtDistribution, Map<String, Long> branchDistribution) {
        this.totalColleges = totalColleges;
        this.totalBranches = totalBranches;
        this.districtDistribution = districtDistribution;
        this.branchDistribution = branchDistribution;
    }

    // Getters and Setters
    public long getTotalColleges() { return totalColleges; }
    public void setTotalColleges(long totalColleges) { this.totalColleges = totalColleges; }

    public long getTotalBranches() { return totalBranches; }
    public void setTotalBranches(long totalBranches) { this.totalBranches = totalBranches; }

    public Map<String, Long> getDistrictDistribution() { return districtDistribution; }
    public void setDistrictDistribution(Map<String, Long> districtDistribution) { this.districtDistribution = districtDistribution; }

    public Map<String, Long> getBranchDistribution() { return branchDistribution; }
    public void setBranchDistribution(Map<String, Long> branchDistribution) { this.branchDistribution = branchDistribution; }
}
