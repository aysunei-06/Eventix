using Eventix.Application.Dtos.Auth.Request;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.EntityFrameworkCore;
using Shopify.Application.Responses;
using System.Text;

public class AuthService(UserManager<AppUser> userManager,SignInManager<AppUser> signInManager,IMailService mailService,IHttpContextAccessor httpContextAccessor,ITokenService tokenService) : IAuthService
{
    public async Task<ApiResponse> ForgotPassword(ForgetPasswordDto forgetPasswordDto)
    {
        var request = httpContextAccessor.HttpContext.Request;

        var origin = $"{request.Scheme}://{request.Host}";

        var user = await userManager.FindByEmailAsync(forgetPasswordDto.Email) ;
        if(user == null)
        {
            return new ApiResponse()
            {
                StatusCode = 404,
                Message = "User not found"
            };
        }
        string token = await userManager.GeneratePasswordResetTokenAsync(user) ;
        token = WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(token));

        string resetLink = $"{origin}/api/auth/resetpassword?token={token}&email={forgetPasswordDto.Email}";

        mailService.SendMail(user.Email, "Reset Password", $"Please click the link below to reset your password: {resetLink}");

        return new ApiResponse()
        {
            StatusCode = 200,
            Data = resetLink
        };
    }

    public async Task<ApiResponse> RefreshTokenLoginAsync(RefreshTokenLoginDto dto, int seconds)
    {
        var user = await userManager.Users.FirstOrDefaultAsync(x => x.RefreshToken == dto.RefreshToken);

        if (user is null || user.RefreshTokenExpiry < DateTime.Now.AddMinutes(1))
            throw new Exception();

        var tokenResponse = await tokenService.GenerateToken(user);
        await UpdateUserRefreshToken(user, tokenResponse.RefreshToken, tokenResponse.RefreshTokenExpiresAt);

        return new ApiResponse()
        {
            StatusCode = 200,
            Data = tokenResponse
        };
    }

    public async Task<ApiResponse> ResetPasswordGetAsync(string mail, string token)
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
                StatusCode = 404,
                Message = "User not found"
            };

        token = Encoding.UTF8.GetString(WebEncoders.Base64UrlDecode(token));
        ResetPasswordDto dto = new ResetPasswordDto()
        {
            Email = mail,
            Token = token
        };
        return new ApiResponse()
        {
            StatusCode = 200,
            Message = "Reset password link sent",
            Data = dto
        };
    }

    public async Task<ApiResponse> ResetPasswordPostAsync(ResetPasswordDto dto)
    {
        var user = await userManager.FindByEmailAsync(dto.Email);

        if (user == null)
            return new ApiResponse()
            {
                StatusCode = 404,
                Message = "User not found"
            };
        dto.Token = Encoding.UTF8.GetString(WebEncoders.Base64UrlDecode(dto.Token));

        var result = await userManager.ResetPasswordAsync(user, dto.Token, dto.Password);

        if (!result.Succeeded)
        {
            return new ApiResponse()
            {
                StatusCode = 400,
                Message = result.Errors.First().Description
            };
        }

        return new ApiResponse()
        {
            StatusCode = 200,
            Message = "Password reset successfully"
        };
    }

    public async Task UpdateUserRefreshToken(AppUser appUser, string refreshToken, DateTime refreshTokenExpiry)
    {
        appUser.RefreshToken = refreshToken;
        appUser.RefreshTokenExpiry = refreshTokenExpiry;
        await userManager.UpdateAsync(appUser);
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
