package com.example.firstspringproject;

import com.example.firstspringproject.entity.College;
import com.example.firstspringproject.repository.CollegeRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;

@SpringBootTest
class FirstspringprojectApplicationTests {

	@Autowired
	private CollegeRepository collegeRepository;

	@Test
	void contextLoads() {
		assertNotNull(collegeRepository, "College repository should not be null");
		List<College> colleges = collegeRepository.findAll();
		assertNotNull(colleges, "Colleges list should not be null");
		assertFalse(colleges.isEmpty(), "Colleges list should not be empty, we expect data in eamcetdb");
		System.out.println("Total colleges found in database: " + colleges.size());
		if (!colleges.isEmpty()) {
			College sample = colleges.get(0);
			System.out.println("Sample College: " + sample.getInstitutionName() + " (" + sample.getInstCode() + ") " + sample.getBranchCode());
		}
	}

}
