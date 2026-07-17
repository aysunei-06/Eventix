using Eventix.Application.Dtos.TicketType.Request;
using Eventix.Application.Dtos.TicketType.Response;

public interface ITicketTypeService
{
    Task<List<GetTicketTypeListDto>> GetAllAsync();

    Task<GetTicketTypeDetailDto> GetByIdAsync(Guid id);

    Task CreateAsync(CreateTicketTypeDto dto);

    Task UpdateAsync(UpdateTicketTypeDto dto);

    Task DeleteAsync(Guid id);
}