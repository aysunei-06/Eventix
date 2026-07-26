namespace Eventix.Application.Dtos.Event.Response;

public record GetEventListDto
(
    Guid Id,
    string Name,
    string VenueName,
    DateTime StartDate,
    decimal MinPrice,
    string PosterUrl
);