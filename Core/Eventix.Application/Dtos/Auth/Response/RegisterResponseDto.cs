public record RegisterResponseDto
(
    string FullName,
    string Email,
    TokenResponseDto Token
);