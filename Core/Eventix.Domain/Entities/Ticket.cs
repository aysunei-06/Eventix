using Eventix.Domain.Common;
using Eventix.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Domain.Entities
{
    public class Ticket : BaseEntity
    {
        public string TicketNumber { get; set; } = Guid.NewGuid().ToString();

        public string QrCode { get; set; } = null!;

        public TicketStatus Status { get; set; }

        public Guid TicketTypeId { get; set; }

        public TicketType TicketType { get; set; } = null!;

        public Guid SeatId { get; set; }

        public Seat Seat { get; set; } = null!;
    }
}
