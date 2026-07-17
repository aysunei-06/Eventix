using AutoMapper;
using Eventix.Application.Dtos.Venue.Request;
using Eventix.Application.Dtos.Venue.Response;
using Eventix.Application.Services.Internal.Implementations;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;

public class VenueService
    : GenericService<
        Venue,
        CreateVenueDto,
        UpdateVenueDto,
        GetVenueListDto,
        GetVenueDetailDto>,
      IVenueService
{
    public VenueService(
        IVenueRepository repository,
        IMapper mapper)
        : base(repository, mapper)
    {
    }
}