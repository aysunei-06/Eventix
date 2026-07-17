using AutoMapper;
using Eventix.Application.Dtos.Notification.Response;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Interfaces.Repositories;

namespace Eventix.Application.Services.Internal.Implementations;

public class NotificationService : INotificationService
{
    private readonly INotificationRepository _repository;
    private readonly IMapper _mapper;

    public NotificationService(INotificationRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<List<GetNotificationListDto>> GetAllAsync()
    {
        var notifications = await _repository.GetAllAsync();

        return _mapper.Map<List<GetNotificationListDto>>(notifications);
    }

    public async Task<GetNotificationDetailDto> GetByIdAsync(Guid id)
    {
        var notification = await _repository.GetByIdAsync(id);

        if (notification is null)
            throw new Exception("Notification not found.");

        return _mapper.Map<GetNotificationDetailDto>(notification);
    }

    public async Task MarkAsReadAsync(Guid id)
    {
        var notification = await _repository.GetByIdAsync(id);

        if (notification is null)
            throw new Exception("Notification not found.");

        notification.IsRead = true;

        _repository.Update(notification);

        await _repository.SaveChangesAsync();
    }
}