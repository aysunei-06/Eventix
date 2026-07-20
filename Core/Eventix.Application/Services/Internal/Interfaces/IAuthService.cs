using Eventix.Application.Dtos.Auth.Request;

public interface IAuthService
{
    Task<RegisterResponseDto> RegisterAsync(RegisterDto dto);

    Task<LoginResponseDto> LoginAsync(LoginDto dto);

    Task<TokenResponseDto> RefreshTokenAsync(RefreshTokenDto dto);

    Task ForgotPasswordAsync(ForgetPasswordDto dto);

    Task ResetPasswordAsync(ResetPasswordDto dto);

    Task LogoutAsync(RefreshTokenDto dto);
}
