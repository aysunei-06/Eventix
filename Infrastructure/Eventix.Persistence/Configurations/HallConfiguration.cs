using Eventix.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Eventix.Persistence.Configurations;

public class HallConfiguration : IEntityTypeConfiguration<Hall>
{
    public void Configure(EntityTypeBuilder<Hall> builder)
    {
        builder.HasOne(x => x.Venue)
            .WithMany(x => x.Halls)
            .HasForeignKey(x => x.VenueId)
            .OnDelete(DeleteBehavior.NoAction);
    }
}