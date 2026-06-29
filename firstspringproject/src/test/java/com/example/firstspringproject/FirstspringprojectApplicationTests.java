package com.example.firstspringproject;

import com.example.firstspringproject.entity.College;
import com.example.firstspringproject.entity.User;
import com.example.firstspringproject.repository.CollegeRepository;
import com.example.firstspringproject.repository.UserRepository;
import com.example.firstspringproject.util.PasswordUtil;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
class FirstspringprojectApplicationTests {

	@Autowired
	private CollegeRepository collegeRepository;

	@Autowired
	private UserRepository userRepository;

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

	@Test
	void testUserRegistrationAndLogin() {
		// Clean up test user if already exists
		userRepository.findByUsername("testuser").ifPresent(userRepository::delete);

		// 1. Sign up test user
		String rawPassword = "securePassword123";
		String hashedPassword = PasswordUtil.hashPassword(rawPassword);

		User user = new User(
				"testuser",
				hashedPassword,
				"testuser@example.com",
				"Test User"
		);
		userRepository.save(user);

		// Verify user exists in DB
		assertTrue(userRepository.existsByUsername("testuser"), "User should be registered");
		assertTrue(userRepository.existsByEmail("testuser@example.com"), "User email should exist");

		// 2. Test Sign in (Success)
		User fetched = userRepository.findByUsername("testuser").orElse(null);
		assertNotNull(fetched, "User should be fetched from DB");
		assertTrue(PasswordUtil.checkPassword(rawPassword, fetched.getPassword()), "Passwords should match");

		// 3. Test Sign in (Failure)
		assertFalse(PasswordUtil.checkPassword("wrongPassword", fetched.getPassword()), "Wrong password should fail check");

		// Clean up
		userRepository.delete(fetched);
		assertFalse(userRepository.existsByUsername("testuser"), "User should be deleted from DB");
	}

}
