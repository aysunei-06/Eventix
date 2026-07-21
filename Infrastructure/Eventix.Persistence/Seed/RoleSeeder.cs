using Eventix.Domain.Enums;
using Microsoft.AspNetCore.Identity;

namespace Eventix.Persistence.Seed;

public static class RoleSeeder
{
    public static async Task SeedAsync(RoleManager<IdentityRole<Guid>> roleManager)
    {
        var roles = Enum.GetNames(typeof(UserRoles));

        foreach (var role in roles)
        {
            if (!await roleManager.RoleExistsAsync(role))
            {
                await roleManager.CreateAsync(new IdentityRole<Guid>(role));
            }
        }
    }
}