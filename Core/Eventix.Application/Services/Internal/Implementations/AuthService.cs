using Eventix.Application.Dtos.Auth.Request;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.AspNetCore.Identity;

public class AuthService : IAuthService
{
    private readonly UserManager<AppUser> _userManager;
    private readonly SignInManager<AppUser> _signInManager;
    private readonly IJwtService _jwtService;
    private readonly IRefreshTokenRepository _refreshTokenRepository;

    public AuthService(
        UserManager<AppUser> userManager,
        SignInManager<AppUser> signInManager,
        IJwtService jwtService,
        IRefreshTokenRepository refreshTokenRepository)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _jwtService = jwtService;
        _refreshTokenRepository = refreshTokenRepository;
    }
    public Task ForgotPasswordAsync(ForgetPasswordDto dto)
    {
        throw new NotImplementedException();
    }

    public Task<LoginResponseDto> LoginAsync(LoginDto dto)
    {
        throw new NotImplementedException();
    }

    public Task LogoutAsync(RefreshTokenDto dto)
    {
        throw new NotImplementedException();
    }

    public Task<TokenResponseDto> RefreshTokenAsync(RefreshTokenDto dto)
    {
        throw new NotImplementedException();
    }

    public async Task<RegisterResponseDto> RegisterAsync(RegisterDto dto)
    {
        var emailExist = await _userManager.FindByEmailAsync(dto.Email);

        if (emailExist is not null)
        {
            throw new Exception("Email already exists.");
        }

        var userNameExist = await _userManager.FindByNameAsync(dto.UserName);

        if (userNameExist is not null)
        {
            throw new Exception("Username already exists.");
        }

        var user = new AppUser
        {
            FirstName = dto.FirstName,
            LastName = dto.LastName,
            UserName = dto.UserName,
            Email = dto.Email,
            AvatarPath = dto.Avatar
        };

        var result = await _userManager.CreateAsync(user, dto.Password);

        if (!result.Succeeded)
        {
            throw new Exception(string.Join(", ", result.Errors.Select(x => x.Description)));
        }

        await _userManager.AddToRoleAsync(user, "User");

        var accessToken = await _jwtService.GenerateAccessTokenAsync(user);

        var refreshToken = _jwtService.GenerateRefreshToken();
        refreshToken.UserId = user.Id;

        await _refreshTokenRepository.AddAsync(refreshToken);
        await _refreshTokenRepository.SaveChangesAsync();

        return new RegisterResponseDto(
             $"{user.FirstName} {user.LastName}",
             user.Email!,
             new TokenResponseDto(
                 accessToken,
                 refreshToken.Token,
                 refreshToken.Expires
             )
        );
    }

    public Task ResetPasswordAsync(ResetPasswordDto dto)
    {
        throw new NotImplementedException();
    }
}