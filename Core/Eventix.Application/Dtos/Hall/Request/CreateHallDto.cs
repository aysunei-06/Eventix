namespace Eventix.Application.Dtos.Hall.Request;

public record CreateHallDto
(
    string Name,
    int Capacity,
    Guid VenueId
);