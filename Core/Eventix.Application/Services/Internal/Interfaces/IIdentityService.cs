using Eventix.Application.Dtos.Auth.Request;
using Shopify.Application.Responses;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Application.Services.Internal.Interfaces
{
    public interface IIdentityService
    {
        Task<ApiResponse> RegisterAsync(RegisterDto registerDto, params UserRoles[] roles);
        Task<ApiResponse> LoginAsync(LoginDto loginDto);
        Task<ApiResponse> UpdateUserAsync(UpdateUserDto updateUserDto);
        Task<ApiResponse> GetUserAsync();
        Task<ApiResponse> LogoutAsync();
    }
}
