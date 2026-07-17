using Eventix.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Domain.Entities
{
    public class Favorite : BaseEntity
    {
        public string UserId { get; set; } = null!;

        public Guid EventId { get; set; }

        public Event Event { get; set; } = null!;
    }
}
