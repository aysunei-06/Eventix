using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface IEventImageService
{
    Task<ApiResponse> GetAllAsync(Guid eventId);

    Task<ApiResponse> GetByIdAsync(Guid id);

    Task<ApiResponse> CreateAsync(CreateEventImageDto dto);

    Task<ApiResponse> UpdateAsync(UpdateEventImageDto dto);

    Task<ApiResponse> DeleteAsync(Guid id);
}