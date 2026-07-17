namespace Eventix.Application.Dtos.Review.Response;

public record GetReviewListDto
(
    Guid Id,
    int Rating,
    string Comment,
    string UserName
);