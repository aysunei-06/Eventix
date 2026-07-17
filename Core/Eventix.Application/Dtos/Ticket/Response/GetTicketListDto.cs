using Eventix.Domain.Enums;

namespace Eventix.Application.Dtos.Ticket.Response;

public record GetTicketListDto
(
    Guid Id,
    string TicketNumber,
    TicketStatus Status
);