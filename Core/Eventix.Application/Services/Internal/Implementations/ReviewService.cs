using AutoMapper;
using Eventix.Application.Dtos.Review.Request;
using Eventix.Application.Dtos.Review.Response;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;

namespace Eventix.Application.Services.Internal.Implementations;

public class ReviewService : IReviewService
{
    private readonly IReviewRepository _repository;
    private readonly IMapper _mapper;

    public ReviewService(IReviewRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task CreateAsync(CreateReviewDto dto)
    {
        var entity = _mapper.Map<Review>(dto);

        await _repository.AddAsync(entity);

        await _repository.SaveChangesAsync();
    }

    public async Task DeleteAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        if (entity is null)
            throw new Exception("Review not found.");

        _repository.Delete(entity);

        await _repository.SaveChangesAsync();
    }

    public async Task<List<GetReviewListDto>> GetAllAsync(Guid eventId)
    {
        var entities = await _repository.GetAllAsync(x => x.EventId == eventId);

        return _mapper.Map<List<GetReviewListDto>>(entities);
    }

    public async Task<GetReviewDetailDto> GetByIdAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        return _mapper.Map<GetReviewDetailDto>(entity);
    }

    public async Task UpdateAsync(UpdateReviewDto dto)
    {
        var entity = await _repository.GetByIdAsync(dto.Id);

        _mapper.Map(dto, entity);

        _repository.Update(entity);

        await _repository.SaveChangesAsync();
    }
}