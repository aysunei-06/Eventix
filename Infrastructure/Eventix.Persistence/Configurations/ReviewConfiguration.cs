using Eventix.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Eventix.Persistence.Configurations;

public class ReviewConfiguration : IEntityTypeConfiguration<Review>
{
    public void Configure(EntityTypeBuilder<Review> builder)
    {
        builder.Property(x => x.Comment)
               .HasMaxLength(500);

        builder.HasOne(x => x.Event)
               .WithMany()
               .HasForeignKey(x => x.EventId)
               .OnDelete(DeleteBehavior.NoAction);

    }
}