package com.example.firstspringproject.service;

import com.example.firstspringproject.dto.*;
import com.example.firstspringproject.entity.College;
import com.example.firstspringproject.repository.CollegeRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class CollegeService {

    @Autowired
    private CollegeRepository collegeRepository;

    private List<College> cachedColleges = new ArrayList<>();

    @PostConstruct
    public void init() {
        refreshCache();
    }

    public synchronized void refreshCache() {
        cachedColleges = collegeRepository.findAll();
    }

    // Phase 2: Predict Colleges
    public List<PredictionResponse> predictColleges(PredictionRequest request) {
        if (request.getRank() == null || request.getCategory() == null || request.getGender() == null) {
            return Collections.emptyList();
        }

        return cachedColleges.stream()
                // Filter by eligibility (rank <= cutoff)
                .filter(c -> c.isEligible(request.getRank(), request.getCategory(), request.getGender()))
                // Filter by branch code
                .filter(c -> "All".equalsIgnoreCase(request.getBranch()) || c.getBranchCode().equalsIgnoreCase(request.getBranch()))
                // Filter by district
                .filter(c -> "All".equalsIgnoreCase(request.getDistrict()) || c.getDist().equalsIgnoreCase(request.getDistrict()))
                // Filter by college type
                .filter(c -> "All".equalsIgnoreCase(request.getCollegeType()) || c.getType().equalsIgnoreCase(request.getCollegeType()))
                // Map to DTO
                .map(c -> {
                    Integer cutoff = c.getApplicableCutoff(request.getCategory(), request.getGender());
                    return new PredictionResponse(
                            c.getSno(),
                            c.getInstCode(),
                            c.getInstitutionName(),
                            c.getBranchCode(),
                            c.getType(),
                            c.getDist(),
                            c.getPlace(),
                            c.getCoed(),
                            c.getAffl(),
                            c.getEstd(),
                            cutoff,
                            c.getCollFee()
                    );
                })
                // Sort by cutoff rank ascending (colleges with lower cutoffs are more competitive and closer to user rank)
                .sorted(Comparator.comparing(PredictionResponse::getCutoffRank, Comparator.nullsLast(Comparator.naturalOrder())))
                .collect(Collectors.toList());
    }

    // Phase 2: Get College details by ID (SNO)
    public CollegeDetailsDTO getCollegeDetails(Integer id) {
        // Find the specific branch record by SNO
        College target = cachedColleges.stream()
                .filter(c -> c.getSno().equals(id))
                .findFirst()
                .orElse(null);

        if (target == null) {
            return null;
        }

        // Get all branch records for this institution code
        List<College> institutionBranches = cachedColleges.stream()
                .filter(c -> c.getInstCode().equalsIgnoreCase(target.getInstCode()))
                .collect(Collectors.toList());

        // Map branches to BranchDetails DTOs
        List<CollegeDetailsDTO.BranchDetails> branchDetailsList = institutionBranches.stream()
                .map(c -> {
                    Map<String, Object> cutoffs = new LinkedHashMap<>();
                    cutoffs.put("OC_BOYS", c.getOcBoys());
                    cutoffs.put("OC_GIRLS", c.getOcGirls());
                    cutoffs.put("SC_BOYS", c.getScBoys());
                    cutoffs.put("SC_GIRLS", c.getScGirls());
                    cutoffs.put("ST_BOYS", c.getStBoys());
                    cutoffs.put("ST_GIRLS", c.getStGirls());
                    cutoffs.put("BCA_BOYS", c.getBcaBoys());
                    cutoffs.put("BCA_GIRLS", c.getBcaGirls());
                    cutoffs.put("BCB_BOYS", c.getBcbBoys());
                    cutoffs.put("BCB_GIRLS", c.getBcbGirls());
                    cutoffs.put("BCC_BOYS", c.getBccBoys());
                    cutoffs.put("BCC_GIRLS", c.getBccGirls());
                    cutoffs.put("BCD_BOYS", c.getBcdBoys());
                    cutoffs.put("BCD_GIRLS", c.getBcdGirls());
                    cutoffs.put("BCE_BOYS", c.getBceBoys());
                    cutoffs.put("BCE_GIRLS", c.getBceGirls());
                    cutoffs.put("OC_EWS_BOYS", c.getOcEwsBoys());
                    cutoffs.put("OC_EWS_GIRLS", c.getOcEwsGirls());

                    return new CollegeDetailsDTO.BranchDetails(
                            c.getSno(),
                            c.getBranchCode(),
                            cutoffs
                    );
                })
                .collect(Collectors.toList());

        // Return aggregated college details
        return new CollegeDetailsDTO(
                target.getInstCode(),
                target.getInstitutionName(),
                target.getType(),
                target.getDist(),
                target.getPlace(),
                target.getCoed(),
                target.getAffl(),
                target.getEstd(),
                target.getCollFee(),
                branchDetailsList
        );
    }

    // Phase 2: Search, Sort and Paginate Colleges
    public Map<String, Object> searchColleges(String query, String branch, String district, String type,
                                             int page, int size, String sortBy, String sortDir) {
        List<College> filtered = cachedColleges.stream()
                // Search query
                .filter(c -> query == null || query.trim().isEmpty() ||
                        c.getInstitutionName().toLowerCase().contains(query.toLowerCase()) ||
                        c.getInstCode().toLowerCase().contains(query.toLowerCase()) ||
                        c.getPlace().toLowerCase().contains(query.toLowerCase()))
                // Filter by branch
                .filter(c -> branch == null || branch.equalsIgnoreCase("All") || c.getBranchCode().equalsIgnoreCase(branch))
                // Filter by district
                .filter(c -> district == null || district.equalsIgnoreCase("All") || c.getDist().equalsIgnoreCase(district))
                // Filter by type
                .filter(c -> type == null || type.equalsIgnoreCase("All") || c.getType().equalsIgnoreCase(type))
                .collect(Collectors.toList());

        // Apply Sorting
        Comparator<College> comparator = getComparator(sortBy, sortDir);
        if (comparator != null) {
            filtered.sort(comparator);
        }

        // Apply Pagination
        int totalItems = filtered.size();
        int totalPages = (int) Math.ceil((double) totalItems / size);
        int fromIndex = Math.min(page * size, totalItems);
        int toIndex = Math.min((page + 1) * size, totalItems);

        List<CollegeDTO> content = filtered.subList(fromIndex, toIndex).stream()
                .map(c -> new CollegeDTO(
                        c.getSno(),
                        c.getInstCode(),
                        c.getInstitutionName(),
                        c.getBranchCode(),
                        c.getType(),
                        c.getDist(),
                        c.getPlace(),
                        c.getCoed(),
                        c.getAffl(),
                        c.getEstd(),
                        c.getCollFee()
                ))
                .collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("content", content);
        response.put("pageNo", page);
        response.put("pageSize", size);
        response.put("totalElements", totalItems);
        response.put("totalPages", totalPages);
        response.put("last", page >= totalPages - 1);

        return response;
    }

    private Comparator<College> getComparator(String sortBy, String sortDir) {
        if (sortBy == null || sortBy.trim().isEmpty()) {
            return null;
        }

        Comparator<College> comp = switch (sortBy.toLowerCase()) {
            case "name", "institutionname" -> Comparator.comparing(College::getInstitutionName, Comparator.nullsLast(String.CASE_INSENSITIVE_ORDER));
            case "code", "instcode" -> Comparator.comparing(College::getInstCode, Comparator.nullsLast(String.CASE_INSENSITIVE_ORDER));
            case "fee", "collfee" -> Comparator.comparing(College::getCollFee, Comparator.nullsLast(Comparator.naturalOrder()));
            case "estd" -> Comparator.comparing(College::getEstd, Comparator.nullsLast(Comparator.naturalOrder()));
            case "branch" -> Comparator.comparing(College::getBranchCode, Comparator.nullsLast(String.CASE_INSENSITIVE_ORDER));
            case "district" -> Comparator.comparing(College::getDist, Comparator.nullsLast(String.CASE_INSENSITIVE_ORDER));
            default -> Comparator.comparing(College::getSno);
        };

        if ("desc".equalsIgnoreCase(sortDir)) {
            return comp.reversed();
        }
        return comp;
    }

    // Get unique list of districts
    public List<String> getDistricts() {
        return cachedColleges.stream()
                .map(College::getDist)
                .filter(d -> d != null && !d.trim().isEmpty())
                .distinct()
                .sorted()
                .collect(Collectors.toList());
    }

    // Get unique list of branches
    public List<String> getBranches() {
        return cachedColleges.stream()
                .map(College::getBranchCode)
                .filter(b -> b != null && !b.trim().isEmpty())
                .distinct()
                .sorted()
                .collect(Collectors.toList());
    }

    // Phase 2: Dashboard stats API
    public StatsResponse getStats() {
        long totalColleges = cachedColleges.stream()
                .map(College::getInstCode)
                .distinct()
                .count();

        long totalBranches = cachedColleges.stream()
                .map(College::getBranchCode)
                .distinct()
                .count();

        Map<String, Long> districtDistribution = cachedColleges.stream()
                .filter(c -> c.getDist() != null)
                .collect(Collectors.groupingBy(College::getDist, Collectors.counting()));

        Map<String, Long> branchDistribution = cachedColleges.stream()
                .filter(c -> c.getBranchCode() != null)
                .collect(Collectors.groupingBy(College::getBranchCode, Collectors.counting()));

        // Keep top 15 branches for readable charts if there are too many, or return all
        return new StatsResponse(
                totalColleges,
                totalBranches,
                districtDistribution,
                branchDistribution
        );
    }
}
