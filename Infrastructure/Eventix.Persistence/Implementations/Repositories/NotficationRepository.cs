using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Eventix.Persistence.contexts;
using Eventix.Persistence.Repositories;

namespace Eventix.Persistence.Implementations.Repositories;

public class NotificationRepository
    : Repository<Notification>, INotificationRepository
{
    public NotificationRepository(AppDBContext context)
        : base(context)
    {
    }
}