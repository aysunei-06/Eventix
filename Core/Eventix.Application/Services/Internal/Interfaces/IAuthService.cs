using Eventix.Application.Dtos.Auth.Request;
using Shopify.Application.Responses;

public interface IAuthService
{
    Task<ApiResponse> ForgotPassword(ForgetPasswordDto forgetPasswordDto);
    Task<ApiResponse> VerifyEmailAsync(string mail, string token);
    Task<ApiResponse> ResetPasswordGetAsync(string mail, string token);
    Task<ApiResponse> ResetPasswordPostAsync(ResetPasswordDto resetPasswordDto);
    Task UpdateUserRefreshToken(AppUser appUser, string refreshToken, DateTime refreshTokenExpiry);
    Task<ApiResponse> RefreshTokenLoginAsync(RefreshTokenLoginDto dto, int seconds);

}
