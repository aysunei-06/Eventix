using Eventix.Application.Dtos.Auth.Request;
using Shopify.Application.Responses;

public interface IAuthService
{
    Task<ApiResponse> ForgotPassword(ForgetPasswordDto forgetPasswordDto);
    Task<ApiResponse> VerifyEmaiAsync(string mail, string token);

}
