public interface IGenericService<TCreateDto, TUpdateDto, TListDto, TDetailDto>
{
    Task<List<TListDto>> GetAllAsync();

    Task<TDetailDto> GetByIdAsync(Guid id);

    Task CreateAsync(TCreateDto dto);

    Task UpdateAsync(TUpdateDto dto);

    Task DeleteAsync(Guid id);
}