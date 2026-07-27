using Eventix.Domain.Common;

namespace Eventix.Domain.Entities;

public class OrderItem : BaseEntity
{
    public Guid OrderId { get; set; }

    public Order Order { get; set; } = null!;

    public Guid SeatId { get; set; }

    public Seat Seat { get; set; } = null!;

    public decimal Price { get; set; }
}