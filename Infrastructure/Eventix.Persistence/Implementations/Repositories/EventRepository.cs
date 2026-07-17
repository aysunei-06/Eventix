using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Eventix.Persistence.contexts;
using Eventix.Persistence.Repositories;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Persistence.Implementations.Repositories
{
    public class EventRepository : Repository<Event>, IEventRepository
    {
        public EventRepository(AppDBContext context) : base(context)
        {
        }
    }
}
