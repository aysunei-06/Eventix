namespace Eventix.Application.Dtos.Seat.Response;

public record GetSeatListDto
(
    Guid Id,
    string Row,
    int Number,
    bool IsAvailable
);