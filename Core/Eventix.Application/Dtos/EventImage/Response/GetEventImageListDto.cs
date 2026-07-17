namespace Eventix.Application.Dtos.EventImage.Response;

public record GetEventImageListDto
(
    Guid Id,
    string ImageUrl,
    bool IsMain
);