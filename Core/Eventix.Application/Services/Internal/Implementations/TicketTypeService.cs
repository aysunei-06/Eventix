using AutoMapper;
using Eventix.Application.Dtos.TicketType.Request;
using Eventix.Application.Dtos.TicketType.Response;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;

namespace Eventix.Application.Services.Internal.Implementations;

public class TicketTypeService
    : GenericService<
        TicketType,
        CreateTicketTypeDto,
        UpdateTicketTypeDto,
        GetTicketTypeListDto,
        GetTicketTypeDetailDto>,
      ITicketTypeService
{

    public TicketTypeService(
        ITicketTypeRepository repository,
        IMapper mapper)
        : base(repository, mapper)
    {
    }
}