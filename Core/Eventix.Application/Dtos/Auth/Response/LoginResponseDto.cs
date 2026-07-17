namespace Eventix.Application.Dtos.Auth.Response;

public record LoginResponseDto
(
    string AccessToken,
    string RefreshToken,
    DateTime ExpireDate
);