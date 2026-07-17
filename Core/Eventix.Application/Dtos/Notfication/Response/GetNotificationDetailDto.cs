namespace Eventix.Application.Dtos.Notification.Response;

public record GetNotificationDetailDto
(
    Guid Id,
    string Title,
    string Message,
    bool IsRead,
    DateTime CreatedAt
);