namespace Eventix.Application.Dtos.Auth.Request;

public record ResetPasswordDto
(
    string Email,
    string Token,
    string NewPassword,
    string ConfirmPassword
);