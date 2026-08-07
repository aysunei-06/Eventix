using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Application.Dtos.Seat.Request;

public record CreateSeatRangeDto
(
    Guid HallId,
    Guid TicketTypeId,
    string Row,
    int SeatCount
);
