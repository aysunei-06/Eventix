using Eventix.API.Hubs;
using Eventix.Application.Services.External.Interfaces;
using Microsoft.AspNetCore.SignalR;

namespace Eventix.API.Services;

public class SignalRNotificationService : ISignalRNotificationService
{
    private readonly IHubContext<NotificationHub> _hubContext;

    public SignalRNotificationService(IHubContext<NotificationHub> hubContext)
    {
        _hubContext = hubContext;
    }

    public async Task SendToAllAsync(string message)
    {
        await _hubContext.Clients.All.SendAsync(
            "ReceiveNotification",
            message);
    }
}