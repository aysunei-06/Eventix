namespace Eventix.Application.Dtos.EventImage.Response;

public record GetEventImageDetailDto
(
    Guid Id,
    Guid EventId,
    string ImageUrl,
    bool IsMain
);