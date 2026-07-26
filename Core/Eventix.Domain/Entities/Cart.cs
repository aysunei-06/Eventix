using Eventix.Domain.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Eventix.Domain.Entities;

public class Cart : BaseEntity
{
    public Guid UserId { get; set; }

    [ForeignKey(nameof(UserId))]
    public AppUser User { get; set; }

    public ICollection<CartItem> CartItems { get; set; } = new List<CartItem>();
}