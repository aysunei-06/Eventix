using Eventix.Application.Dtos.Auth.Request;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using Shopify.Application.Responses;
using System.Text;

public class AuthService(UserManager<AppUser> userManager,SignInManager<AppUser> signInManager) : IAuthService
{
    public Task<ApiResponse> ForgotPassword(ForgetPasswordDto forgetPasswordDto)
    {
        throw new NotImplementedException();
    }

    public async Task<ApiResponse> VerifyEmaiAsync(string mail, string token)
    {
        if (string.IsNullOrWhiteSpace(mail) || string.IsNullOrWhiteSpace(token))
            return new ApiResponse()
            {
                StatusCode = 400,
                Message = "Invalid token"
            };
        var user = await userManager.FindByEmailAsync(mail);
        if (user == null)
            return new ApiResponse()
            {
                StatusCode = 400,
                Message = "User not found"
            };
        if (user.EmailConfirmed)
        {
            return new ApiResponse()
            {
                StatusCode = 400,
                Message = "Email already verified"
            };
        }
        token = Encoding.UTF8.GetString(WebEncoders.Base64UrlDecode(token));

        var result =await userManager.ConfirmEmailAsync(user, token);

        if (!result.Succeeded)
        {
            return new ApiResponse()
            {
                StatusCode = 400,
                Message = result.Errors.First().Description
            };

        }
        await signInManager.SignInAsync(user, true);
        return new ApiResponse()
        {
            StatusCode = 200,
            Message = "Email verified succesfully"
        };

    }
}
