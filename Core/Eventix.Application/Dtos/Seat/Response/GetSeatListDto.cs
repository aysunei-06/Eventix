namespace Eventix.Application.Dtos.Seat.Response;

public record GetSeatListDto
(
    Guid Id,
    string Row,
    int Number,
    string TicketType,
    decimal Price,
    bool IsAvailable,
    string Status
);