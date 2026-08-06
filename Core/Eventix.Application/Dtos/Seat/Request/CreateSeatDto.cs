namespace Eventix.Application.Dtos.Seat.Request;

public record CreateSeatDto
(
    string Row,
    int Number,
    Guid HallId,
    Guid TicketTypeId
);  