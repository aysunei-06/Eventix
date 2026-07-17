using AutoMapper;
using Eventix.Application.Dtos.Seat.Request;
using Eventix.Application.Dtos.Seat.Response;
using Eventix.Application.Services.Internal.Implementations;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;

public class SeatService
    : GenericService<Seat,
    CreateSeatDto,
    UpdateSeatDto,
    GetSeatListDto,
    GetSeatListDto>,
    ISeatService
{
    public SeatService(
        ISeatRepository repository,
        IMapper mapper)
        : base(repository, mapper)
    {
    }
}