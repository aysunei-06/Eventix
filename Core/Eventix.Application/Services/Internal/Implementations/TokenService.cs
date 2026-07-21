using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Eventix.Application.Responses;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace Eventix.Application.Services.Internal.Implementations;

public class TokenService : ITokenService
{
    private readonly IConfiguration _config;
    private readonly UserManager<AppUser> _userManager;

    public TokenService(IConfiguration config, UserManager<AppUser> userManager)
    {
        _config = config;
        _userManager = userManager;
    }

    public async Task<TokenResponse> GenerateToken(AppUser appUser)
    {
        // 1. Gather user claims for the JWT
        var claims = new List<Claim>
        {
            new Claim(ClaimTypes.NameIdentifier, appUser.Id.ToString()),
            new Claim(ClaimTypes.Email, appUser.Email ?? string.Empty),
            new Claim(ClaimTypes.Name, appUser.UserName ?? string.Empty)
        };

        // Add user roles to claims
        var roles = await _userManager.GetRolesAsync(appUser);
        foreach (var role in roles)
        {
            claims.Add(new Claim(ClaimTypes.Role, role));
        }

        // 2. Setup Security Key & Credentials
        var secretKey = _config["Jwt:SecretKey"]
            ?? throw new InvalidOperationException("Jwt:SecretKey is not configured.");

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        // 3. Set Expiration Dates
        var accessTokenExpireMinutes = double.TryParse(_config["Jwt:ExpireMinutes"], out double mins) ? mins : 60;
        var refreshTokenExpireDays = double.TryParse(_config["Jwt:RefreshTokenExpireDays"], out double days) ? days : 7;

        var accessTokenExpiresAt = DateTime.UtcNow.AddMinutes(accessTokenExpireMinutes);
        var refreshTokenExpiresAt = DateTime.UtcNow.AddDays(refreshTokenExpireDays);

        // 4. Build Access Token
        var tokenOptions = new JwtSecurityToken(
            issuer: _config["Jwt:Issuer"],
            audience: _config["Jwt:Audience"],
            claims: claims,
            expires: accessTokenExpiresAt,
            signingCredentials: creds
        );

        var accessToken = new JwtSecurityTokenHandler().WriteToken(tokenOptions);
        var refreshToken = GenerateRefreshToken();

        // 5. Populate and Return TokenResponse
        return new TokenResponse
        {
            Accesstoken = accessToken,
            RefreshToken = refreshToken,
            AccesTokenExpiresAt = accessTokenExpiresAt,
            RefreshTokenExpiresAt = refreshTokenExpiresAt
        };
    }

    private static string GenerateRefreshToken()
    {
        var randomNumber = new byte[64];
        using var rng = RandomNumberGenerator.Create();
        rng.GetBytes(randomNumber);
        return Convert.ToBase64String(randomNumber);
    }
}