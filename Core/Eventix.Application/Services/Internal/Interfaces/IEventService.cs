using Eventix.Application.Dtos.Event.Request;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface IEventService
{
    Task<ApiResponse> GetAllAsync();

    Task<ApiResponse> GetByIdAsync(Guid id);

    Task<ApiResponse> CreateAsync(CreateEventDto dto);

    Task<ApiResponse> UpdateAsync(UpdateEventDto dto);

    Task<ApiResponse> DeleteAsync(Guid id);

    Task<ApiResponse> SearchAsync(string keyword);

    Task<ApiResponse> GetByCategoryAsync(Guid categoryId);

    Task<ApiResponse> GetUpcomingEventsAsync();
}