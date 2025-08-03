package co.sigrep.sigrep_backend.service;

import co.sigrep.sigrep_backend.dto.AuthRequest;
import co.sigrep.sigrep_backend.dto.AuthResponse;
import co.sigrep.sigrep_backend.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final JwtUtil jwtUtil;
    private final AuthenticationManager authManager;

    @Autowired
    public AuthService(JwtUtil jwtUtil, AuthenticationManager authManager) {
        this.jwtUtil = jwtUtil;
        this.authManager = authManager;
    }

    public AuthResponse login(AuthRequest request) {
        System.out.println("⚡ Intentando login de: " + request.getEmail());

        Authentication auth = authManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        String token = jwtUtil.generateToken(auth.getName());

        System.out.println("✅ Autenticación exitosa.");
        return new AuthResponse(token);
    }
}

