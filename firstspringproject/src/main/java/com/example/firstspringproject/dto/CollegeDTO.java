package com.example.firstspringproject.dto;

public class CollegeDTO {
    private Integer sno;
    private String instCode;
    private String institutionName;
    private String branchCode;
    private String type;
    private String dist;
    private String place;
    private String coed;
    private String affl;
    private Integer estd;
    private Integer collFee;

    // Constructors
    public CollegeDTO() {
    }

    public CollegeDTO(Integer sno, String instCode, String institutionName, String branchCode,
                      String type, String dist, String place, String coed, String affl,
                      Integer estd, Integer collFee) {
        this.sno = sno;
        this.instCode = instCode;
        this.institutionName = institutionName;
        this.branchCode = branchCode;
        this.type = type;
        this.dist = dist;
        this.place = place;
        this.coed = coed;
        this.affl = affl;
        this.estd = estd;
        this.collFee = collFee;
    }

    // Getters and Setters
    public Integer getSno() { return sno; }
    public void setSno(Integer sno) { this.sno = sno; }

    public String getInstCode() { return instCode; }
    public void setInstCode(String instCode) { this.instCode = instCode; }

    public String getInstitutionName() { return institutionName; }
    public void setInstitutionName(String institutionName) { this.institutionName = institutionName; }

    public String getBranchCode() { return branchCode; }
    public void setBranchCode(String branchCode) { this.branchCode = branchCode; }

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
}
