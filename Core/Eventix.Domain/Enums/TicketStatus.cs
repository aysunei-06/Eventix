using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Domain.Enums
{
    public enum TicketStatus
    {
        Reserved = 1,
        Paid,
        Cancelled,
        Used,
        Active
    }
}
