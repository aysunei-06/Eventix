using Eventix.Application.Dtos.Venue.Request;
using Eventix.Application.Dtos.Venue.Response;
using Eventix.Application.Services.Internal.Interfaces;

public interface IVenueService
    : IGenericService<
        CreateVenueDto,
        UpdateVenueDto,
        GetVenueListDto,
        GetVenueDetailDto>
{
}