using Eventix.Domain.Common;
using Eventix.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Domain.Entities
{
    public class Payment : BaseEntity
    {
        public decimal Amount { get; set; }

        public string TransactionId { get; set; } = null!;

        public PaymentStatus Status { get; set; }

        public Guid OrderId { get; set; }

        public Order Order { get; set; } = null!;
    }
}
