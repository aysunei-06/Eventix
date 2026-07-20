namespace Eventix.Application.Dtos.Auth.Request;

public record RegisterDto
(
    string FirstName,
    string LastName,
    string UserName,
    string Email,
    string Password,
    string Avatar,
    string ConfirmPassword
);