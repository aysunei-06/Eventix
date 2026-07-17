using Eventix.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Eventix.Persistence.Configurations;

public class FavoriteConfiguration : IEntityTypeConfiguration<Favorite>
{
    public void Configure(EntityTypeBuilder<Favorite> builder)
    {
        builder.HasOne(x => x.Event)
               .WithMany()
               .HasForeignKey(x => x.EventId)
               .OnDelete(DeleteBehavior.NoAction);

        builder.HasOne(x => x.AppUser)
               .WithMany(x => x.Favorites)
               .HasForeignKey(x => x.UserId)
               .OnDelete(DeleteBehavior.NoAction);
    }
}