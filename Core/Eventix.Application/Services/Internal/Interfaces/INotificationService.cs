using Eventix.Application.Dtos.Notification.Response;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface INotificationService
{
    Task<List<GetNotificationListDto>> GetAllAsync();

    Task<GetNotificationDetailDto> GetByIdAsync(Guid id);

    Task MarkAsReadAsync(Guid id);
}