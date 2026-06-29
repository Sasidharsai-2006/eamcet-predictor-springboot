package com.example.firstspringproject.dto;

import java.util.List;
import java.util.Map;

public class CollegeDetailsDTO {
    private String instCode;
    private String institutionName;
    private String type;
    private String dist;
    private String place;
    private String coed;
    private String affl;
    private Integer estd;
    private Integer collFee;
    private List<BranchDetails> branches;

    // Static inner class for branch details
    public static class BranchDetails {
        private Integer sno;
        private String branchCode;
        private Map<String, Object> cutoffs;

        public BranchDetails() {
        }

        public BranchDetails(Integer sno, String branchCode, Map<String, Object> cutoffs) {
            this.sno = sno;
            this.branchCode = branchCode;
            this.cutoffs = cutoffs;
        }

        public Integer getSno() { return sno; }
        public void setSno(Integer sno) { this.sno = sno; }

        public String getBranchCode() { return branchCode; }
        public void setBranchCode(String branchCode) { this.branchCode = branchCode; }

        public Map<String, Object> getCutoffs() { return cutoffs; }
        public void setCutoffs(Map<String, Object> cutoffs) { this.cutoffs = cutoffs; }
    }

    // Constructors
    public CollegeDetailsDTO() {
    }

    public CollegeDetailsDTO(String instCode, String institutionName, String type, String dist,
                             String place, String coed, String affl, Integer estd, Integer collFee,
                             List<BranchDetails> branches) {
        this.instCode = instCode;
        this.institutionName = institutionName;
        this.type = type;
        this.dist = dist;
        this.place = place;
        this.coed = coed;
        this.affl = affl;
        this.estd = estd;
        this.collFee = collFee;
        this.branches = branches;
    }

    // Getters and Setters
    public String getInstCode() { return instCode; }
    public void setInstCode(String instCode) { this.instCode = instCode; }

    public String getInstitutionName() { return institutionName; }
    public void setInstitutionName(String institutionName) { this.institutionName = institutionName; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getDist() { return dist; }
    public void setDist(String dist) { this.dist = dist; }

    public String getPlace() { return place; }
    public void setPlace(String place) { this.place = place; }

    public String getCoed() { return coed; }
    public void setCoed(String coed) { this.coed = coed; }

    public String getAffl() { return affl; }
    public void setAffl(String affl) { this.affl = affl; }

    public Integer getEstd() { return estd; }
    public void setEstd(Integer estd) { this.estd = estd; }

    public Integer getCollFee() { return collFee; }
    public void setCollFee(Integer collFee) { this.collFee = collFee; }

    public List<BranchDetails> getBranches() { return branches; }
    public void setBranches(List<BranchDetails> branches) { this.branches = branches; }
}
