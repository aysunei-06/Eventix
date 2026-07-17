using Eventix.Application.Dtos.Favorite.Request;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface IFavoriteService
{
    Task<ApiResponse> CreateAsync(CreateFavoriteDto dto);

    Task<ApiResponse> DeleteAsync(Guid id);

    Task<ApiResponse> GetAllAsync();
}