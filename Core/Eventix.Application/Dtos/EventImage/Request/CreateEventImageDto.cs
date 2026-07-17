namespace Eventix.Application.Dtos.EventImage.Request;

public record CreateEventImageDto
(
    Guid EventId,
    string ImageUrl,
    bool IsMain
);