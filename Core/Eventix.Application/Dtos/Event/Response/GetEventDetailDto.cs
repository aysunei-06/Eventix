using Eventix.Domain.Enums;

namespace Eventix.Application.Dtos.Event.Response;

public record GetEventDetailDto
(
    Guid Id,
    string Name,
    string Description,
    string PosterUrl,
    decimal MinPrice,
    EventStatus Status,
    DateTime StartDate,
    DateTime EndDate,

    Guid CategoryId,
    Guid OrganizerId,
    Guid VenueId,
    Guid HallId,

    string Category,
    string Organizer,
    string Venue,
    string Hall,

    DateTime TicketSaleStart,
    DateTime TicketSaleEnd
);