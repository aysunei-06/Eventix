namespace Eventix.Application.Dtos.Auth.Request;

public record LoginDto
(
    string EmailOrUserName,
    string Password
);