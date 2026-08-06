using Eventix.Domain.Enums;
using Microsoft.AspNetCore.Http;

namespace Eventix.Application.Dtos.Event.Request;

public record CreateEventDto
(
    string Name,
    string Description,
    DateTime StartDate,
    DateTime EndDate,
    IFormFile? Poster,
    decimal MinPrice,
    EventStatus Status,
    Guid CategoryId,
    Guid OrganizerId,
    Guid VenueId,
    Guid HallId,
    DateTime TicketSaleStart,
    DateTime TicketSaleEnd
);