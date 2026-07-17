using Eventix.Domain.Enums;

public record UpdateTicketDto
(
    Guid Id,
    string TicketNumber,
    string QrCode,
    TicketStatus Status,
    Guid TicketTypeId,
    Guid SeatId
);