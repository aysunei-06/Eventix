namespace Eventix.Application.Dtos.Review.Response;

public record GetReviewDetailDto
(
    Guid Id,
    int Rating,
    string Comment,
    string UserName,
    DateTime CreatedAt
);