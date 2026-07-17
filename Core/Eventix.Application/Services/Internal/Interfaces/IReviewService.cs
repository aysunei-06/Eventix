using Eventix.Application.Dtos.Review.Request;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface IReviewService
{
    Task<ApiResponse> GetAllAsync(Guid eventId);

    Task<ApiResponse> GetByIdAsync(Guid id);

    Task<ApiResponse> CreateAsync(CreateReviewDto dto);

    Task<ApiResponse> UpdateAsync(UpdateReviewDto dto);

    Task<ApiResponse> DeleteAsync(Guid id);
}