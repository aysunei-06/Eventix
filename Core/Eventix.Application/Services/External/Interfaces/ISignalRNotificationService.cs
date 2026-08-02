namespace Eventix.Application.Services.External.Interfaces;

public interface ISignalRNotificationService
{
    Task SendToAllAsync(string message);
}