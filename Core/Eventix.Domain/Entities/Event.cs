using Eventix.Domain.Common;
using Eventix.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Domain.Entities
{
    public class Event : BaseEntity
    {
        public string Title { get; set; } = null!;

        public string Description { get; set; } = null!;

        public DateTime StartDate { get; set; }

        public DateTime EndDate { get; set; }

        public string PosterUrl { get; set; } = null!;

        public decimal MinPrice { get; set; }

        public EventStatus Status { get; set; }

        public Guid CategoryId { get; set; }
        public Category Category { get; set; } = null!;

        public Guid OrganizerId { get; set; }
        public Organizer Organizer { get; set; } = null!;

        public Guid VenueId { get; set; }
        public Venue Venue { get; set; } = null!;

        public Guid HallId { get; set; }
        public Hall Hall { get; set; } = null!;

        public ICollection<TicketType> TicketTypes { get; set; } = new List<TicketType>();
        public DateTime TicketSaleStart { get; set; }

        public DateTime TicketSaleEnd { get; set; }
    }
}