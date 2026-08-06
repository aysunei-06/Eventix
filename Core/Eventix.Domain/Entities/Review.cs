    using Eventix.Domain.Common;

    namespace Eventix.Domain.Entities;

    public class Review : BaseEntity
    {
        public int Rating { get; set; }

        public string Comment { get; set; } = null!;

        public Guid UserId { get; set; }

        public AppUser User { get; set; } = null!;

    }