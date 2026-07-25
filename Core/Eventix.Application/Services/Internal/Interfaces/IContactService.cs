using Eventix.Application.Dtos.Contact.Request;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface IContactService
{
    Task SendMessageAsync(SendContactMessageDto dto);
}