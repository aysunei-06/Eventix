using AutoMapper;
using Eventix.Application.Dtos.Hall.Request;
using Eventix.Application.Dtos.Hall.Response;
using Eventix.Application.Services.Internal.Implementations;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces;

public class HallService
    : GenericService<Hall,
    CreateHallDto,
    UpdateHallDto,
    GetHallListDto,
    GetHallListDto>,
    IHallService
{
    public HallService(
        IHallRepository repository,
        IMapper mapper)
        : base(repository, mapper)
    {
    }
}