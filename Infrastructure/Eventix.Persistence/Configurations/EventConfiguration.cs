using Eventix.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Eventix.Persistence.Configurations;

public class EventConfiguration : IEntityTypeConfiguration<Event>
{
    public void Configure(EntityTypeBuilder<Event> builder)
    {
        builder.Property(x => x.MinPrice)
            .HasColumnType("decimal(18,2)");

        builder.HasOne(x => x.Category)
            .WithMany(x => x.Events)
            .HasForeignKey(x => x.CategoryId)
            .OnDelete(DeleteBehavior.NoAction);

        builder.HasOne(x => x.Organizer)
            .WithMany(x => x.Events)
            .HasForeignKey(x => x.OrganizerId)
            .OnDelete(DeleteBehavior.NoAction);

        builder.HasOne(x => x.Venue)
            .WithMany(x => x.Events)
            .HasForeignKey(x => x.VenueId)
            .OnDelete(DeleteBehavior.NoAction);

        builder.HasOne(x => x.Hall)
            .WithMany(x => x.Events)
            .HasForeignKey(x => x.HallId)
            .OnDelete(DeleteBehavior.NoAction);
    }
}