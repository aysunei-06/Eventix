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
        var claims = new List<Claim>
        {
            new Claim(ClaimTypes.NameIdentifier, appUser.Id.ToString()),
            new Claim(ClaimTypes.Email, appUser.Email ?? string.Empty),
            new Claim(ClaimTypes.Name, appUser.UserName ?? string.Empty)
        };

        var roles = await _userManager.GetRolesAsync(appUser);

        foreach (var role in roles)
        {
            claims.Add(new Claim(ClaimTypes.Role, role));
        }

        var secretKey = _config["JwtSettings:SecurityKey"];

        if (string.IsNullOrWhiteSpace(secretKey))
            throw new Exception("JwtSettings:SecurityKey is not configured.");

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey));

        var credentials = new SigningCredentials(
            key,
            SecurityAlgorithms.HmacSha256
        );

        int accessTokenMinutes = int.TryParse(
            _config["JwtSettings:AccessTokenExpirationMinutes"],
            out var minutes)
            ? minutes
            : 15;

        DateTime accessTokenExpireDate = DateTime.UtcNow.AddMinutes(accessTokenMinutes);

        DateTime refreshTokenExpireDate = DateTime.UtcNow.AddDays(7);

        var token = new JwtSecurityToken(
            issuer: _config["JwtSettings:Issuer"],
            audience: _config["JwtSettings:Audience"],
            claims: claims,
            expires: accessTokenExpireDate,
            signingCredentials: credentials
        );

        string accessToken = new JwtSecurityTokenHandler().WriteToken(token);

        string refreshToken = GenerateRefreshToken();

        return new TokenResponse
        {
            AccessToken = accessToken,
            RefreshToken = refreshToken,
            AccessTokenExpiresAt = accessTokenExpireDate,
            RefreshTokenExpiresAt = refreshTokenExpireDate
        };
    }

    private static string GenerateRefreshToken()
    {
        byte[] randomNumber = new byte[64];

        using var rng = RandomNumberGenerator.Create();

        rng.GetBytes(randomNumber);

        return Convert.ToBase64String(randomNumber);
    }
}