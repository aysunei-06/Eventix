using Microsoft.AspNetCore.Identity;

namespace Eventix.Domain.Entities;

public class AppUser : IdentityUser<Guid>
{
    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string? AvatarPath { get; set; }

    public string? RefreshToken { get; set; }
    public bool IsDeleted { get; set; }

    public DateTime? RefreshTokenExpiry { get; set; }

    public ICollection<Favorite> Favorites { get; set; }
        = new List<Favorite>();

    public ICollection<Review> Reviews { get; set; }
        = new List<Review>();
}