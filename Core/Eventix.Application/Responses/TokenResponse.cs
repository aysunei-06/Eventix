using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Application.Responses
{
    public class TokenResponse
    {
        public string Accesstoken { get; set; }
        public string RefreshToken { get; set; }
        public DateTime AccesTokenExpiresAt { get; set; }
        public DateTime RefreshTokenExpiresAt { get; set; }

    }
}
