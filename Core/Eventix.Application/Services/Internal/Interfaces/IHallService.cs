using Eventix.Application.Dtos.Hall.Request;
using Eventix.Application.Dtos.Hall.Response;

public interface IHallService
{
    Task<List<GetHallListDto>> GetAllAsync();

    Task<GetHallListDto> GetByIdAsync(Guid id);

    Task CreateAsync(CreateHallDto dto);

    Task UpdateAsync(UpdateHallDto dto);

    Task DeleteAsync(Guid id);
}