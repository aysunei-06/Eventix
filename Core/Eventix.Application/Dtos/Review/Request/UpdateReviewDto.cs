namespace Eventix.Application.Dtos.Review.Request;

public record UpdateReviewDto
(
    Guid Id,
    int Rating,
    string Comment
);