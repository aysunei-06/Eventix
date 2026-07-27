using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Domain.Enums
{
    public enum PaymentStatus
    {
        Pending = 1,
        Success,
        Failed,
        Refunded,
        Completed,
        Paid
    }
}
