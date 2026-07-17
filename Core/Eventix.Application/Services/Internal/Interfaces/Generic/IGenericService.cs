using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface IGenericService<TCreateDto, TUpdateDto, TListDto, TDetailDto>
{
    Task<ApiResponse> CreateAsync(TCreateDto dto);

    Task<ApiResponse> UpdateAsync(TUpdateDto dto);

    Task<ApiResponse> DeleteAsync(Guid id);

    Task<ApiResponse> GetAllAsync();

    Task<ApiResponse> GetByIdAsync(Guid id);

}