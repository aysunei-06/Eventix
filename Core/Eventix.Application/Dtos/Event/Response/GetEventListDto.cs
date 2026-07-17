namespace Eventix.Application.Dtos.Event.Response;

public record GetEventListDto
(
    Guid Id,
    string Title,
    string PosterUrl,
    decimal MinPrice,
    DateTime StartDate
);