using Eventix.Domain.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Eventix.Domain.Entities;

public class CartItem : BaseEntity
{
    public Guid CartId { get; set; }

    [ForeignKey(nameof(CartId))]
    public Cart Cart { get; set; }

    public Guid SeatId { get; set; }

    [ForeignKey(nameof(SeatId))]
    public Seat Seat { get; set; }

    public int Quantity { get; set; } = 1;
}