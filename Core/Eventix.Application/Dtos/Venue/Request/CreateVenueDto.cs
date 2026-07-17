namespace Eventix.Application.Dtos.Venue.Request;

public record CreateVenueDto
(
    string Name,
    string Address,
    string City
);