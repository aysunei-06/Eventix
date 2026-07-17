using Eventix.Application.Dtos.Auth.Request;
using Eventix.Application.Dtos.Auth.Response;

public interface IAuthService
{
    Task<RegisterResponseDto> RegisterAsync(RegisterDto dto);

    Task<LoginResponseDto> LoginAsync(LoginDto dto);

    Task<TokenResponseDto> RefreshTokenAsync(RefreshTokenDto dto);

    Task ForgotPasswordAsync(ForgotPasswordDto dto);

    Task ResetPasswordAsync(ResetPasswordDto dto);

    Task LogoutAsync();
}