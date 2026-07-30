namespace Eventix.Application.Dtos.Hall.Response;

public record GetHallDetailDto
(
    Guid Id,
    string Name,
    int Capacity,
    Guid VenueId,
    string Venue
);