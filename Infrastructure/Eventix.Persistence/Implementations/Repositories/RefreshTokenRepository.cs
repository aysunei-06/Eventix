using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Eventix.Persistence.contexts;

namespace Eventix.Persistence.Repositories;

public class RefreshTokenRepository
    : Repository<RefreshToken>, IRefreshTokenRepository
{
    public RefreshTokenRepository(AppDBContext context)
        : base(context)
    {
    }
}