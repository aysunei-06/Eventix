using Eventix.Application.Dtos.Favorite.Request;
using Eventix.Application.Dtos.Favorite.Response;

public interface IFavoriteService
{
    Task AddAsync(CreateFavoriteDto dto);

    Task RemoveAsync(Guid id);

    Task<List<GetFavoriteListDto>> GetAllAsync();
}