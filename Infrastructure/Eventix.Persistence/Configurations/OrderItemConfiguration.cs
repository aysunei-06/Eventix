using Eventix.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Eventix.Persistence.Configurations;

public class OrderItemConfiguration : IEntityTypeConfiguration<OrderItem>
{
    public void Configure(EntityTypeBuilder<OrderItem> builder)
    {
        builder.Property(x => x.Price)
               .HasColumnType("decimal(18,2)");

        builder.HasOne(x => x.Order)
               .WithMany(x => x.OrderItems)
               .HasForeignKey(x => x.OrderId)
               .OnDelete(DeleteBehavior.NoAction);

        builder.HasOne(x => x.Ticket)
               .WithMany()
               .HasForeignKey(x => x.TicketId)
               .OnDelete(DeleteBehavior.NoAction);
    }
}