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
    public class EventImageRepository : Repository<EventImage>, IEventImageRepository
    {
        public EventImageRepository(AppDBContext context) : base(context)
        {
        }
    }
}
