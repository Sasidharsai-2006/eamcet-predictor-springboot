package com.example.firstspringproject.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "apeamsetdata")
public class College {

    @Id
    @Column(name = "SNO")
    private Integer sno;

    @Column(name = "INSTCODE")
    private String instCode;

    @Column(name = "NAME OF THE INSTITUTION")
    private String institutionName;

    @Column(name = "TYPE")
    private String type;

    @Column(name = "INST_REG")
    private String instReg;

    @Column(name = "DIST")
    private String dist;

    @Column(name = "PLACE")
    private String place;

    @Column(name = "COED")
    private String coed;

    @Column(name = "`AFFL.`")
    private String affl;

    @Column(name = "ESTD")
    private Integer estd;

    @Column(name = "A_REG")
    private String aReg;

    @Column(name = "branch_code")
    private String branchCode;

    @Column(name = "OC_BOYS", columnDefinition = "TEXT")
    private String ocBoys;

    @Column(name = "OC_GIRLS")
    private Integer ocGirls;

    @Column(name = "SC_BOYS")
    private Integer scBoys;

    @Column(name = "SC_GIRLS")
    private Integer scGirls;

    @Column(name = "ST_BOYS", columnDefinition = "TEXT")
    private String stBoys;

    @Column(name = "ST_GIRLS")
    private Integer stGirls;

    @Column(name = "BCA_BOYS", columnDefinition = "TEXT")
    private String bcaBoys;

    @Column(name = "BCA_GIRLS")
    private Integer bcaGirls;

    @Column(name = "BCB_BOYS", columnDefinition = "TEXT")
    private String bcbBoys;

    @Column(name = "BCB_GIRLS")
    private Integer bcbGirls;

    @Column(name = "BCC_BOYS", columnDefinition = "TEXT")
    private String bccBoys;

    @Column(name = "BCC_GIRLS")
    private Integer bccGirls;

    @Column(name = "BCD_BOYS", columnDefinition = "TEXT")
    private String bcdBoys;

    @Column(name = "BCD_GIRLS")
    private Integer bcdGirls;

    @Column(name = "BCE_BOYS", columnDefinition = "TEXT")
    private String bceBoys;

    @Column(name = "BCE_GIRLS")
    private Integer bceGirls;

    @Column(name = "OC_EWS_BOYS", columnDefinition = "TEXT")
    private String ocEwsBoys;

    @Column(name = "OC_EWS_GIRLS", columnDefinition = "TEXT")
    private String ocEwsGirls;

    @Column(name = "COLLFEE")
    private Integer collFee;

    // Constructors
    public College() {
    }

    // Getters and Setters
    public Integer getSno() { return sno; }
    public void setSno(Integer sno) { this.sno = sno; }

    public String getInstCode() { return instCode; }
    public void setInstCode(String instCode) { this.instCode = instCode; }

    public String getInstitutionName() { return institutionName; }
    public void setInstitutionName(String institutionName) { this.institutionName = institutionName; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getInstReg() { return instReg; }
    public void setInstReg(String instReg) { this.instReg = instReg; }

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

    public String getAReg() { return aReg; }
    public void setAReg(String aReg) { this.aReg = aReg; }

    public String getBranchCode() { return branchCode; }
    public void setBranchCode(String branchCode) { this.branchCode = branchCode; }

    public String getOcBoys() { return ocBoys; }
    public void setOcBoys(String ocBoys) { this.ocBoys = ocBoys; }

    public Integer getOcGirls() { return ocGirls; }
    public void setOcGirls(Integer ocGirls) { this.ocGirls = ocGirls; }

    public Integer getScBoys() { return scBoys; }
    public void setScBoys(Integer scBoys) { this.scBoys = scBoys; }

    public Integer getScGirls() { return scGirls; }
    public void setScGirls(Integer scGirls) { this.scGirls = scGirls; }

    public String getStBoys() { return stBoys; }
    public void setStBoys(String stBoys) { this.stBoys = stBoys; }

    public Integer getStGirls() { return stGirls; }
    public void setStGirls(Integer stGirls) { this.stGirls = stGirls; }

    public String getBcaBoys() { return bcaBoys; }
    public void setBcaBoys(String bcaBoys) { this.bcaBoys = bcaBoys; }

    public Integer getBcaGirls() { return bcaGirls; }
    public void setBcaGirls(Integer bcaGirls) { this.bcaGirls = bcaGirls; }

    public String getBcbBoys() { return bcbBoys; }
    public void setBcbBoys(String bcbBoys) { this.bcbBoys = bcbBoys; }

    public Integer getBcbGirls() { return bcbGirls; }
    public void setBcbGirls(Integer bcbGirls) { this.bcbGirls = bcbGirls; }

    public String getBccBoys() { return bccBoys; }
    public void setBccBoys(String bccBoys) { this.bccBoys = bccBoys; }

    public Integer getBccGirls() { return bccGirls; }
    public void setBccGirls(Integer bccGirls) { this.bccGirls = bccGirls; }

    public String getBcdBoys() { return bcdBoys; }
    public void setBcdBoys(String bcdBoys) { this.bcdBoys = bcdBoys; }

    public Integer getBcdGirls() { return bcdGirls; }
    public void setBcdGirls(Integer bcdGirls) { this.bcdGirls = bcdGirls; }

    public String getBceBoys() { return bceBoys; }
    public void setBceBoys(String bceBoys) { this.bceBoys = bceBoys; }

    public Integer getBceGirls() { return bceGirls; }
    public void setBceGirls(Integer bceGirls) { this.bceGirls = bceGirls; }

    public String getOcEwsBoys() { return ocEwsBoys; }
    public void setOcEwsBoys(String ocEwsBoys) { this.ocEwsBoys = ocEwsBoys; }

    public String getOcEwsGirls() { return ocEwsGirls; }
    public void setOcEwsGirls(String ocEwsGirls) { this.ocEwsGirls = ocEwsGirls; }

    public Integer getCollFee() { return collFee; }
    public void setCollFee(Integer collFee) { this.collFee = collFee; }

    // Helper methods to safely parse text values containing spaces
    private Integer parseInteger(String val) {
        if (val == null) return null;
        String trimmed = val.trim();
        if (trimmed.isEmpty() || trimmed.equalsIgnoreCase("null") || trimmed.equalsIgnoreCase("n/a")) {
            return null;
        }
        try {
            return Integer.parseInt(trimmed);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public Integer getBoysCutoff(String category) {
        if (category == null) return null;
        return switch (category.toUpperCase()) {
            case "OC" -> parseInteger(ocBoys);
            case "SC" -> scBoys;
            case "ST" -> parseInteger(stBoys);
            case "BCA" -> parseInteger(bcaBoys);
            case "BCB" -> parseInteger(bcbBoys);
            case "BCC" -> parseInteger(bccBoys);
            case "BCD" -> parseInteger(bcdBoys);
            case "BCE" -> parseInteger(bceBoys);
            case "OC_EWS", "EWS" -> parseInteger(ocEwsBoys);
            default -> null;
        };
    }

    public Integer getGirlsCutoff(String category) {
        if (category == null) return null;
        return switch (category.toUpperCase()) {
            case "OC" -> ocGirls;
            case "SC" -> scGirls;
            case "ST" -> stGirls;
            case "BCA" -> bcaGirls;
            case "BCB" -> bcbGirls;
            case "BCC" -> bccGirls;
            case "BCD" -> bcdGirls;
            case "BCE" -> bceGirls;
            case "OC_EWS", "EWS" -> parseInteger(ocEwsGirls);
            default -> null;
        };
    }

    public boolean isEligible(int userRank, String category, String gender) {
        boolean isBoys = "Boys".equalsIgnoreCase(gender) || "Male".equalsIgnoreCase(gender);
        Integer boysCutoff = getBoysCutoff(category);
        Integer girlsCutoff = isBoys ? null : getGirlsCutoff(category);

        boolean eligible = false;
        if (boysCutoff != null && userRank <= boysCutoff) {
            eligible = true;
        }
        if (girlsCutoff != null && userRank <= girlsCutoff) {
            eligible = true;
        }
        return eligible;
    }

    // Get the maximum available cutoff for a given category/gender selection (used for display as "Last Rank")
    public Integer getApplicableCutoff(String category, String gender) {
        boolean isBoys = "Boys".equalsIgnoreCase(gender) || "Male".equalsIgnoreCase(gender);
        Integer boysCutoff = getBoysCutoff(category);
        Integer girlsCutoff = isBoys ? null : getGirlsCutoff(category);

        if (boysCutoff == null) return girlsCutoff;
        if (girlsCutoff == null) return boysCutoff;
        return Math.max(boysCutoff, girlsCutoff);
    }
}
