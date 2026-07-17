namespace Eventix.Application.Dtos.Venue.Response;

public record GetVenueDetailDto
(
    Guid Id,
    string Name,
    string Address,
    string City
);