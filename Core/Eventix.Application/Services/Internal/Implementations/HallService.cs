using Eventix.Application.Dtos.Hall.Request;
using Eventix.Application.Dtos.Hall.Response;

public class HallService : IHallService
{
    public Task CreateAsync(CreateHallDto dto)
    {
        throw new NotImplementedException();
    }

    public Task DeleteAsync(Guid id)
    {
        throw new NotImplementedException();
    }

    public Task<List<GetHallListDto>> GetAllAsync()
    {
        throw new NotImplementedException();
    }

    public Task<GetHallListDto> GetByIdAsync(Guid id)
    {
        throw new NotImplementedException();
    }

    public Task UpdateAsync(UpdateHallDto dto)
    {
        throw new NotImplementedException();
    }
}