using Eventix.Application.Dtos.Auth.Request;
using Eventix.Application.Services.Internal.Interfaces;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Shopify.Application.Responses;
using System.Data;

namespace Eventix.API.Controllers
{
    [ApiController]

    [Route("api/[controller]/[action]")]
    public class IdentityController(IIdentityService identityService) : ControllerBase
    {
        [HttpPost]
        public async Task<IActionResult> Register([FromForm] RegisterDto dto)
        {
            ApiResponse result = await identityService.RegisterAsync(dto, UserRoles.User);
            return StatusCode(result.StatusCode, result);
        }
        [HttpPost]
        public async Task<IActionResult> Login([FromForm] LoginDto dto)
        {
            ApiResponse result = await identityService.LoginAsync(dto);
            return StatusCode(result.StatusCode, result);
        }
        [HttpPut]
        [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Roles = "Admin,User")]
        public async Task<IActionResult> Update([FromForm] UpdateUserDto dto)
        {
            ApiResponse result = await identityService.UpdateUserAsync(dto);
            return StatusCode(result.StatusCode, result);
        }

        [HttpGet]
        [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Roles = "Admin,User")]
        public async Task<IActionResult> Info()
        {
            ApiResponse result = await identityService.GetUserAsync();
            return StatusCode(result.StatusCode, result);
        }

    }
}
