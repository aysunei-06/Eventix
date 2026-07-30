namespace Eventix.Application.Dtos.Hall.Response;

public record GetHallListDto
(
    Guid Id,
    string Name,
    int Capacity,
    Guid VenueId,
    string Venue
);