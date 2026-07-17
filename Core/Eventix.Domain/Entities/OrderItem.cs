using Eventix.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Domain.Entities
{

    public class OrderItem : BaseEntity
    {
        public Guid OrderId { get; set; }

        public Order Order { get; set; } = null!;

        public Guid TicketId { get; set; }

        public Ticket Ticket { get; set; } = null!;

        public decimal Price { get; set; }
    }
}
