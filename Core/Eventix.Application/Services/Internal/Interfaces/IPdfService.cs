using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Application.Services.Internal.Interfaces
{
    public interface IPdfService
    {
        byte[] GenerateTicketPdf(
            string eventName,
            DateTime eventDate,
            string seat,
            string ticketNumber,
            byte[] qrCode);
    }
}
