using Eventix.Application.Dtos.Seat.Request;
using Eventix.Application.Dtos.Seat.Response;

public interface ISeatService
{
    Task<List<GetSeatListDto>> GetAllAsync();

    Task<GetSeatListDto> GetByIdAsync(Guid id);

    Task CreateAsync(CreateSeatDto dto);

    Task UpdateAsync(UpdateSeatDto dto);

    Task DeleteAsync(Guid id);
}