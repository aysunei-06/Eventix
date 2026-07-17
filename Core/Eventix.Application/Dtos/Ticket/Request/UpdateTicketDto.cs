using Eventix.Domain.Enums;

namespace Eventix.Application.Dtos.Ticket.Request;

public record UpdateTicketDto
(
    Guid Id,
    TicketStatus Status
);