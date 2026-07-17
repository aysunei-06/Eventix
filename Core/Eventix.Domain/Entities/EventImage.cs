using Eventix.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Domain.Entities
{
    public class EventImage : BaseEntity
    {
        public string ImageUrl { get; set; } = null!;

        public bool IsMain { get; set; }

        public Guid EventId { get; set; }

        public Event Event { get; set; } = null!;
    }
}
