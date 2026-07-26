namespace Eventix.Application.Dtos.Cart.Response;

public class CartItemResponseDto
{
    public Guid SeatId { get; set; }

    public string EventName { get; set; } = null!;

    public string SeatNumber { get; set; } = null!;

    public decimal Price { get; set; }

    public int Quantity { get; set; }
}