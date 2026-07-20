

namespace Eventix.Application.Services.Internal.Interfaces
{
    public interface IJwtService
    {
        Task<string> GenerateAccessTokenAsync(AppUser user);
        RefreshToken GenerateRefreshToken();
    }
}
