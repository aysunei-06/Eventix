namespace Eventix.Application.Dtos.Favorite.Response;

public record GetFavoriteListDto
(
    Guid Id,
    Guid EventId,
    string EventTitle,
    string PosterUrl,
    DateTime EventDate
);