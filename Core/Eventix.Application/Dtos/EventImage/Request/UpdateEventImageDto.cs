namespace Eventix.Application.Dtos.EventImage.Request;

public record UpdateEventImageDto
(
    Guid Id,
    Guid EventId,
    string ImageUrl,
    bool IsMain
);