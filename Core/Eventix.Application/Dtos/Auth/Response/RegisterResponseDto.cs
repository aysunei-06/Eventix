namespace Eventix.Application.Dtos.Auth.Response;

public record RegisterResponseDto
(
    string Id,
    string UserName,
    string Email
);