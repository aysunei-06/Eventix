namespace Eventix.Application.Dtos.Seat.Request;

public record UpdateSeatDto
(
    Guid Id,
    string Row,
    int Number,
    bool IsAvailable,
    Guid HallId
);