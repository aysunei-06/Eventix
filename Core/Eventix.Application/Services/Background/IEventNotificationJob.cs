using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Application.Services.Background
{
    public interface IEventNotificationJob
    {
        Task NotifyTicketSaleStarted(Guid eventId);
    }
}
