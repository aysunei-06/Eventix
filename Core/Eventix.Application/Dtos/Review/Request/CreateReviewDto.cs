namespace Eventix.Application.Dtos.Review.Request;

public record CreateReviewDto
(
    int Rating,
    string Comment,
    Guid EventId
);