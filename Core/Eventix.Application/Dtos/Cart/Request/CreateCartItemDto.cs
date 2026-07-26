namespace Eventix.Application.Dtos.Cart.Request;

public class CreateCartItemDto
{
    public Guid SeatId { get; set; }

    public int Quantity { get; set; } = 1;
}