namespace Eventix.Application.Dtos.Auth.Response;

public record TokenResponseDto
(
    string AccessToken,
    string RefreshToken,
    DateTime ExpireDate
);