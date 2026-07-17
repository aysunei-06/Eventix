using Eventix.Domain.Common;


namespace Eventix.Domain.Entities
{
    public class Notification : BaseEntity
    {
        public string Title { get; set; } = null!;

        public string Message { get; set; } = null!;

        public bool IsRead { get; set; }

        public string UserId { get; set; } = null!;
    }
}
