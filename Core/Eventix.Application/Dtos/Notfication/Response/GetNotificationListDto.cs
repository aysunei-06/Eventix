namespace Eventix.Application.Dtos.Notification.Response;

public record GetNotificationListDto
(
    Guid Id,
    string Title,
    bool IsRead
);