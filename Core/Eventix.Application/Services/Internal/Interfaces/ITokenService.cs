using Eventix.Application.Responses;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Application.Services.Internal.Interfaces
{
    public interface ITokenService
    {
        Task<TokenResponse> GenerateToken(AppUser appUser);
    }
}
