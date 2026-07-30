using Eventix.Domain.Common;

namespace Eventix.Domain.Entities;

public class Review : BaseEntity
{
    public int Rating { get; set; }

    public string Comment { get; set; } = null!;

    public string UserId { get; set; } = null!;

    public AppUser User { get; set; } = null!;

    public Guid EventId { get; set; }

    public Event Event { get; set; } = null!;
}