using Eventix.Domain.Enums;

namespace Eventix.Application.Dtos.Ticket.Response;

public record GetTicketDetailDto
(
    Guid Id,
    string TicketNumber,
    string QrCode,
    TicketStatus Status,
    string EventTitle,
    string Seat
);