namespace Eventix.Application.Dtos.Hall.Request;

public record UpdateHallDto
(
    Guid Id,
    string Name,
    int Capacity,
    Guid VenueId
);