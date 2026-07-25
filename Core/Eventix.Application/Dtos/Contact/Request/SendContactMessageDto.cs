

namespace Eventix.Application.Dtos.Contact.Request;

   public record SendContactMessageDto(
    string Name,
    string Email,
    string Subject,
    string Message
);