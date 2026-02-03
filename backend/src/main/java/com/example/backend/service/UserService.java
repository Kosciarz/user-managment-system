package com.example.backend.service;

import com.example.backend.dto.UpdateUserDto;
import com.example.backend.dto.UserRequestDto;
import com.example.backend.exception.ConfilictException;
import com.example.backend.exception.NotFoundException;
import com.example.backend.model.User;
import com.example.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> findAll() {
        return userRepository.findAll();
    }

    public User findById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("User with id: " + id + " not found"));
    }

    public User create(UserRequestDto dto) {
        User user = new User();
        user.setName(dto.name());
        user.setEmail(dto.email());
        return userRepository.save(user);
    }

    public void delete(Long id) {
        userRepository.deleteById(id);
    }

    @Transactional
    public User update(Long id, UpdateUserDto dto) throws ConfilictException {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("User with id: " + id + " not found"));

        if (dto.name() != null
                && !dto.name().isBlank()
                && !dto.name().equals(user.getName())) {
            user.setName(dto.name());
        }

        if (dto.email() != null
                && !dto.email().isBlank()
                && !dto.email().equals(user.getEmail())) {
            if (userRepository.existsByEmailAndIdNot(dto.email(), id)) {
                throw new ConfilictException(dto.email());
            }

            user.setEmail(dto.email());
        }

        return userRepository.save(user);
    }
}
