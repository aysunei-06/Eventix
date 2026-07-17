using Eventix.Application.Services.Internal.Interfaces;

public interface ICategoryService : IGenericService<
    CreateCategoryDto,
    UpdateCategoryDto,
    GetCategoryListDto,
    GetCategoryDetailDto>
{
}