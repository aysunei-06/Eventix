using Eventix.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Domain.Entities
{
    public class Organizer : BaseEntity
    {
        public string CompanyName { get; set; } = null!;

        public string Description { get; set; } = null!;

        public string? LogoUrl { get; set; }

        public bool IsVerified { get; set; }

        public ICollection<Event> Events { get; set; } = new List<Event>();
    }
}
