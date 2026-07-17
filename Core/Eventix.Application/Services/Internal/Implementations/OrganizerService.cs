using AutoMapper;
using Eventix.Application.Dtos.Organizer.Request;
using Eventix.Application.Dtos.Organizer.Response;
using Eventix.Application.Services.Internal.Implementations;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;

public class OrganizerService
    : GenericService<
        Organizer,
        CreateOrganizerDto,
        UpdateOrganizerDto,
        GetOrganizerListDto,
        GetOrganizerDetailDto>,
      IOrganizerService
{
    public OrganizerService(
        IOrganizerRepository repository,
        IMapper mapper)
        : base(repository, mapper)
    {
    }
}