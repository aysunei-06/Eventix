using AutoMapper;
using Eventix.Application.Dtos.Notification.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Interfaces.Repositories;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class NotificationService : INotificationService
{
    private readonly INotificationRepository _notificationRepository;
    private readonly IMapper _mapper;

    public NotificationService(
        INotificationRepository notificationRepository,
        IMapper mapper)
    {
        _notificationRepository = notificationRepository;
        _mapper = mapper;
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var notifications = await _notificationRepository.GetAllAsync();

        return new ApiResponse(
            200,
            _mapper.Map<List<GetNotificationListDto>>(notifications),
            null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var notification = await _notificationRepository.GetByIdAsync(id);

        if (notification is null)
            throw new NotFoundException("Notification not found.");

        return new ApiResponse(
            200,
            _mapper.Map<GetNotificationDetailDto>(notification),
            null);
    }

    public async Task<ApiResponse> MarkAsReadAsync(Guid id)
    {
        var notification = await _notificationRepository.GetByIdAsync(id);

        if (notification is null)
            throw new NotFoundException("Notification not found.");

        notification.IsRead = true;

        _notificationRepository.Update(notification);

        await _notificationRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Notification marked as read.");
    }
}