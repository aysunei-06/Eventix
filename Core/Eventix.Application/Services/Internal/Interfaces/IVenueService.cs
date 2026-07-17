using Eventix.Application.Dtos.Venue.Request;
using Eventix.Application.Dtos.Venue.Response;

public interface IVenueService
    : IGenericService<
        CreateVenueDto,
        UpdateVenueDto,
        GetVenueListDto,
        GetVenueDetailDto>
{
}