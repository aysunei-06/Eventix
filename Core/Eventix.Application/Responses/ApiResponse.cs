using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Shopify.Application.Responses
{
    public record ApiResponse(int StatusCode, object? Data, string? Message);
}
