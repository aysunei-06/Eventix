using Eventix.Application.Dtos.Ticket.Request;
using Eventix.Application.Dtos.Ticket.Response;

public interface ITicketService
{
    Task<List<GetTicketListDto>> GetAllAsync();

    Task<GetTicketDetailDto> GetByIdAsync(Guid id);

    Task UpdateAsync(UpdateTicketDto dto);

    Task ValidateTicketAsync(Guid id);
}