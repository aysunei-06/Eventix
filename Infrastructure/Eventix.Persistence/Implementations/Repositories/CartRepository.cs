using Eventix.Domain.Entities;
using Eventix.Persistence.contexts;
using Eventix.Persistence.Repositories;

public class CartRepository : Repository<Cart>, ICartRepository
{
    public CartRepository(AppDBContext context) : base(context)
    {
    }
}   