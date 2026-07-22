using Eventix.Application.Dtos.Auth.Request;
using Eventix.Application.Services.Internal.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Shopify.Application.Responses;

namespace Eventix.API.Controllers;

[ApiController]
[Route("api/[controller]/[action]")]
public class AuthController(IAuthService authService) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> ForgotPassword([FromForm] ForgetPasswordDto dto)
    {
        ApiResponse result = await authService.ForgotPassword(dto);
        return StatusCode(result.StatusCode, result);
    }

    [HttpGet]
    public async Task<IActionResult> ResetPassword([FromQuery] string token, [FromQuery] string email)
    {
        ApiResponse result = await authService.ResetPasswordGetAsync(mail: email, token: token);
        return StatusCode(result.StatusCode, result);
    }

    [HttpPost]
    public async Task<IActionResult> ResetPassword([FromForm] ResetPasswordDto dto)
    {
        ApiResponse result = await authService.ResetPasswordPostAsync(dto);
        return StatusCode(result.StatusCode, result);
    }

    [HttpGet("VerifyEmail")]
    public async Task<IActionResult> VerifyEmail([FromQuery] string token, [FromQuery] string email)
    {
        var result = await authService.VerifyEmailAsync(email, token);
        return StatusCode(result.StatusCode, result);
    }
}