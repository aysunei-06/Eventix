using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface INotificationService
{
    Task<ApiResponse> GetAllAsync();

    Task<ApiResponse> GetByIdAsync(Guid id);

    Task<ApiResponse> MarkAsReadAsync(Guid id);
}