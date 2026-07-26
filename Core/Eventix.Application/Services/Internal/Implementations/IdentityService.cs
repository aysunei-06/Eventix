using Eventix.Application.Dtos.Auth.Request;
using Eventix.Application.Dtos.Auth.Response;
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
      ITokenService tokenService,
      IHttpContextAccessor httpContextAccessor) : IIdentityService
    {
        public async Task<ApiResponse> GetUserAsync()
        {
            var user = await userManager.GetUserAsync(httpContextAccessor.HttpContext?.User);

            if (user == null)
            {
                return new ApiResponse()
                {
                    StatusCode = 400,
                    Message = "User not found"
                };
            }

            UserDto dto = new UserDto()
            {
                Email = user.Email,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Id = user.Id.ToString(),
                UserName = user.UserName
            };


            return new ApiResponse()
            {
                StatusCode = 200,
                Data = dto
            };
        }

        public async Task<ApiResponse> LoginAsync(LoginDto loginDto)
        {
            var user = await userManager.FindByNameAsync(loginDto.EmailOrUserName);

            if (user == null)
            {
                user = await userManager.FindByEmailAsync(loginDto.EmailOrUserName);
                if (user == null)
                    return new ApiResponse()
                    {
                        StatusCode = 400,
                        Message = "Invalid username or email"
                    };
            }

            if (user.IsDeleted)
            {
                return new ApiResponse()
                {
                    StatusCode = 400,
                    Message = "User is deleted"
                };
            }

            var result = await signInManager.PasswordSignInAsync(user, loginDto.Password, false, true);

            if (result.IsLockedOut)
                return new ApiResponse()
                {
                    StatusCode = 400,
                    Message = "User is locked out. Please try again later."
                };

            if (result.IsNotAllowed)
            {
                return new ApiResponse()
                {
                    StatusCode = 400,
                    Message = "User is not allowed to log in. Please authorize the user first."
                };
            }

            if (!result.Succeeded)
            {
                return new ApiResponse()
                {
                    StatusCode = 400,
                    Message = "Invalid username or password"
                };
            }
            var tokenResponse = await tokenService.GenerateToken(user);
            await authService.UpdateUserRefreshToken(user, tokenResponse.RefreshToken, tokenResponse.RefreshTokenExpiresAt);

            return new ApiResponse()
            {
                Message = "Login successfully",
                StatusCode = 200,
                Data = tokenResponse
            };
        }

        public async Task<ApiResponse> LogoutAsync()
        {
            await signInManager.SignOutAsync();
            return new ApiResponse()
            {
                StatusCode = 200,
                Message = "Logout successfully"
            };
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
                return new ApiResponse(400, null, "Username is already taken.");

            exists = await userManager.FindByEmailAsync(registerDto.Email);

            if (exists != null)
                return new ApiResponse(400, null, $"Email '{registerDto.Email}' is already taken.");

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
            string verifyLink = $"{orign}/api/auth/VerifyEmail?token={token}&email={appUser.Email}";
            mailService.SendMail(appUser.Email,"Verify Email",$"Please click the link below to verify your email:{verifyLink} ");


            return new ApiResponse()
            {
                StatusCode = 200,
                Message = "Register successfully"
            };
        }

        public async Task<ApiResponse> UpdateUserAsync(UpdateUserDto updateUserDto)
        {
            var user = await userManager.GetUserAsync(httpContextAccessor.HttpContext?.User);

            if (user == null)
            {
                return new ApiResponse()
                {
                    StatusCode = 400,
                    Message = "User not found"
                };
            }

            var emailExists = await userManager.FindByEmailAsync(updateUserDto.Email);

            if (emailExists != null && emailExists.Id != user.Id)
            {
                return new ApiResponse(400, null, "Email already exists.");
            }

            user.FirstName = updateUserDto.FirstName;
            user.LastName = updateUserDto.LastName;
            user.Email = updateUserDto.Email;
            user.UserName = updateUserDto.UserName;

            var result = await userManager.UpdateAsync(user);

            if (!result.Succeeded)
            {
                return new ApiResponse()
                {
                    StatusCode = 400,
                    Message = result.Errors.First().Description
                };
            }

            if (!string.IsNullOrWhiteSpace(updateUserDto.Password) &&
                !string.IsNullOrWhiteSpace(updateUserDto.OldPassword))
            {
                result = await userManager.ChangePasswordAsync(
                    user,
                    updateUserDto.OldPassword,
                    updateUserDto.Password);

                if (!result.Succeeded)
                {
                    return new ApiResponse()
                    {
                        StatusCode = 400,
                        Message = result.Errors.First().Description
                    };
                }
            }

            await signInManager.RefreshSignInAsync(user);

            return new ApiResponse()
            {
                StatusCode = 200,
                Message = "User updated successfully"
            };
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
