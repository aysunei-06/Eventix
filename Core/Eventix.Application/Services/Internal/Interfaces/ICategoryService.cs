using Eventix.Application.Dtos.Category.Request;
using Eventix.Application.Dtos.Category.Response;

public interface ICategoryService
    : IGenericService<
        CreateCategoryDto,
        UpdateCategoryDto,
        GetCategoryListDto,
        GetCategoryDetailDto>
{
}