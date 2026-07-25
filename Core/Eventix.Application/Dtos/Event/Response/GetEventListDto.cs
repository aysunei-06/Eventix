namespace Eventix.Application.Dtos.Event.Response;

public record GetEventListDto
(
    Guid Id,
    string Title,
    string VenueName,
    DateTime StartDate,
    decimal Price,
    string ImageUrl
);