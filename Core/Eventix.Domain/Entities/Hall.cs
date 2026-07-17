using Eventix.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Domain.Entities
{
    public class Hall : BaseEntity
    {
        public string Name { get; set; } = null!;

        public int Capacity { get; set; }

        public Guid VenueId { get; set; }

        public Venue Venue { get; set; } = null!;

        public ICollection<Seat> Seats { get; set; } = new List<Seat>();

        public ICollection<Event> Events { get; set; } = new List<Event>();
    }
}
