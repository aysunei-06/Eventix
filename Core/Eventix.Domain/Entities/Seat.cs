using Eventix.Domain.Common;
using Eventix.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Domain.Entities
{
    public class Seat : BaseEntity
    {
        public string Row { get; set; } = null!;

        public int Number { get; set; }

        public bool IsAvailable { get; set; } = true;

        public Guid HallId { get; set; }
        public SeatStatus Status { get; set; } = SeatStatus.Available;

        public Hall Hall { get; set; } = null!;
        public Guid TicketTypeId { get; set; }

        public TicketType TicketType { get; set; } = null!;
    }
}
