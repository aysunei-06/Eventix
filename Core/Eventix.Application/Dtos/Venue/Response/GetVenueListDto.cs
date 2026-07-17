namespace Eventix.Application.Dtos.Venue.Response;

public record GetVenueListDto
(
    Guid Id,
    string Name,
    string City
);