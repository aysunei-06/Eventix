using Microsoft.AspNetCore.Identity;

namespace Eventix.Domain.Entities;

public class AppUser : IdentityUser<Guid>
{
    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string? AvatarPath { get; set; }

    public ICollection<RefreshToken> RefreshTokens { get; set; }
        = new List<RefreshToken>();

    public ICollection<Favorite> Favorites { get; set; }
        = new List<Favorite>();

    public ICollection<Review> Reviews { get; set; }
        = new List<Review>();
}