using Eventix.Domain.Entities;
using Eventix.Persistence.contexts;
using Eventix.Persistence.Repositories;

public class CartItemRepository
    : Repository<CartItem>, ICartItemRepository
{
    public CartItemRepository(AppDBContext context)
        : base(context)
    {
    }
}