package com.cfs.appointment.config;

import com.cfs.appointment.entity.*;
import com.cfs.appointment.repository.*;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@Profile("demo")
@RequiredArgsConstructor
public class DemoProfiles implements CommandLineRunner {
    private final UserRepository users;
    private final PatientRepository patients;
    private final DoctorRepository doctors;
    private final PasswordEncoder encoder;

    @Override
    @Transactional
    public void run(String... args) {
        String[] firstNames = {"Aarav", "Diya", "Kabir", "Meera", "Rohan", "Ananya", "Dev", "Isha", "Arjun", "Nisha"};
        String[] surnames = {"Shah", "Patel", "Rao", "Singh", "Das", "Joshi"};
        String[] groups = {"A+", "B+", "O+", "AB+", "A-", "O-", "B-", "AB-"};
        String[] specialties = {"Cardiology", "Dermatology", "Neurology", "Pediatrics", "Orthopedics", "General Medicine"};

        for (int i = 0; i < 80; i++) {
            boolean doctor = i >= 60;
            String email = (doctor ? "doctor" : "patient") + (i + 1) + "@demo.clinova.invalid";
            if (users.findByEmail(email).isPresent()) {
                continue;
            }
            String name = firstNames[i % firstNames.length] + " " + surnames[i / 10 % surnames.length];
            User user = new User();
            user.setEmail(email);
            user.setFullName(name + " (Demo)");
            user.setRole(doctor ? Role.DOCTOR : Role.PATIENT);
            user.setPassword(encoder.encode(UUID.randomUUID().toString()));
            users.save(user);

            if (doctor) {
                Doctor profile = new Doctor();
                profile.setUser(user);
                profile.setSpecialty(specialties[i % specialties.length]);
                profile.setConsultationFee(400.0 + 100 * (i % 5));
                profile.setIsverified(true);
                doctors.save(profile);
            } else {
                Patient profile = new Patient();
                profile.setUser(user);
                profile.setBloodGroup(groups[i % groups.length]);
                patients.save(profile);
            }
        }
    }
}
