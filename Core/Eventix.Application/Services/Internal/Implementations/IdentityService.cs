using Eventix.Application.Dtos.Auth.Request;
using Eventix.Application.Services.Internal.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using Shopify.Application.Responses;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Principal;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Application.Services.Internal.Implementations
{
    public class IdentityService(UserManager<AppUser> userManager,
        SignInManager<AppUser> signInManager,
        IMailService mailService,
      IAuthService authService,
      RoleManager<IdentityRole<Guid>> roleManager,
      IHttpContextAccessor httpContextAccessor) : IIdentityService
    {
        public Task<ApiResponse> GetUserAsync()
        {
            throw new NotImplementedException();
        }

        public Task<ApiResponse> LoginAsync(LoginDto loginDto)
        {
            throw new NotImplementedException();
        }

        public Task<ApiResponse> LogoutAsync()
        {
            throw new NotImplementedException();
        }

        public async Task<ApiResponse> RegisterAsync(RegisterDto registerDto, params UserRoles[] roles)
        {
        var roleResult= await RoleExists(roles.Select(x=>x.ToString()).ToArray());
            if (!roleResult)
                throw new Exception("Role is not found");

            var request = httpContextAccessor.HttpContext.Request;
            string orign = $"{request.Scheme}://{request.Host}";

            var exists = await userManager.FindByNameAsync(registerDto.UserName);
            if (exists != null)
                return new ApiResponse()
                {
                    StatusCode = 400,
                    Message = "User already exists"
                };
            AppUser appUser = new AppUser()
            {
                UserName = registerDto.UserName,
                Email = registerDto.Email,
                FirstName = registerDto.FirstName,
                LastName = registerDto.LastName
            };
            var result = await userManager.CreateAsync(appUser, registerDto.Password);
            if (!result.Succeeded)
            {
                return new ApiResponse()
                {
                    StatusCode = 400,
                    Message = result.Errors.First().Description
                };
            }
            await userManager.AddToRolesAsync(appUser, roles.Select(x => x.ToString()).ToArray());

            string token = await userManager.GenerateEmailConfirmationTokenAsync(appUser);
            token= WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(token));
            string verifyLink = $"{orign}/api/auth/VerifyEmail?={token}&email={appUser.Email}";
            mailService.SendMail(appUser.Email,"Verify Email",$"Please click the link below to verify your email:{verifyLink} ");


            return new ApiResponse()
            {
                StatusCode = 200,
                Message = "Register successfully"
            };
        }

        public Task<ApiResponse> UpdateUserAsync(UpdateUserDto updateUserDto)
        {
            throw new NotImplementedException();
        }
        private async Task<bool> RoleExists(string[] roles)
        {
            foreach (var role in roles)
            {
                var result = await roleManager.RoleExistsAsync(role);
                if (!result)
                    return result;
            }
            return true;
        }
    }
}
