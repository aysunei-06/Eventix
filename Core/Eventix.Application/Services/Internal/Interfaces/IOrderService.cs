using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface IOrderService
{
    Task<ApiResponse> CreateAsync();

    Task<ApiResponse> GetAllAsync();

    Task<ApiResponse> GetByIdAsync(Guid id);

    Task<ApiResponse> CancelAsync(Guid id);

    Task<ApiResponse> GetMyOrdersAsync();
}