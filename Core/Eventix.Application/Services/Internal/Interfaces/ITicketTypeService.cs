using Eventix.Application.Dtos.TicketType.Request;
using Eventix.Application.Dtos.TicketType.Response;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface ITicketTypeService : IGenericService<
    CreateTicketTypeDto,
    UpdateTicketTypeDto,
    GetTicketTypeListDto,
    GetTicketTypeDetailDto>
{
}