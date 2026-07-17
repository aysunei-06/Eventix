namespace Eventix.Application.Dtos.Venue.Request;

public record UpdateVenueDto
(
    Guid Id,
    string Name,
    string Address,
    string City
);