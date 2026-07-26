namespace Eventix.Application.Dtos.Cart.Response;

public class CartResponseDto
{
    public List<CartItemResponseDto> Items { get; set; } = [];

    public decimal TotalPrice { get; set; }
}