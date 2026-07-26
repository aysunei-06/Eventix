using Eventix.Application.Dtos.Cart.Request;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.External.Interfaces;

public interface ICartService
{
    Task<ApiResponse> GetCartAsync();

    Task<ApiResponse> AddToCartAsync(CreateCartItemDto dto);

    Task<ApiResponse> RemoveFromCartAsync(Guid seatId);

    Task<ApiResponse> ClearCartAsync();
}