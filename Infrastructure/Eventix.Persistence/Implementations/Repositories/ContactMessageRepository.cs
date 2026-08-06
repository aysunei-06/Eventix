using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Eventix.Persistence.contexts;
namespace Eventix.Persistence.Repositories;

public class ContactMessageRepository
    : Repository<ContactMessage>, IContactMessageRepository
{
    public ContactMessageRepository(AppDBContext context)
        : base(context)
    {
    }
}