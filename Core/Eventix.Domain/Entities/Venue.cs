using Eventix.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Domain.Entities
{
    public class Venue : BaseEntity
    {
        public string Name { get; set; } = null!;

        public string Address { get; set; } = null!;

        public string City { get; set; } = null!;

        public ICollection<Hall> Halls { get; set; } = new List<Hall>();

        public ICollection<Event> Events { get; set; } = new List<Event>();
    }
}
