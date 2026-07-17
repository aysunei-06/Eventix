using Eventix.Domain.Enums;

namespace Eventix.Application.Dtos.Event.Request;

public record UpdateEventDto
(
    Guid Id,
    string Title,
    string Description,
    DateTime StartDate,
    DateTime EndDate,
    string PosterUrl,
    decimal MinPrice,
    EventStatus Status,
    Guid CategoryId,
    Guid OrganizerId,
    Guid VenueId,
    Guid HallId,
    DateTime TicketSaleStart,
    DateTime TicketSaleEnd
);