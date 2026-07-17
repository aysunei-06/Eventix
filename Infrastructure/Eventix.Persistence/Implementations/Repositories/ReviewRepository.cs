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
    public class ReviewRepository : Repository<Review>, IReviewRepository
    {
        public ReviewRepository(AppDBContext context) : base(context)
        {
        }
    }
}
