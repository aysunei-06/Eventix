using Eventix.Domain.Common;
using Eventix.Domain.Entities;

public class TicketType : BaseEntity
{
    public string Name { get; set; } = null!;

    public decimal Price { get; set; }

    public int Quantity { get; set; }

    public int RemainingQuantity { get; set; }

    public Guid EventId { get; set; }

    public Event Event { get; set; } = null!;

    public ICollection<Ticket> Tickets { get; set; } = new List<Ticket>();

    // Əlavə et ↓↓↓

    public ICollection<Seat> Seats { get; set; } = new List<Seat>();
}