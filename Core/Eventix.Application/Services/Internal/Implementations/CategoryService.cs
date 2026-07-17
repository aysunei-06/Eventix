using AutoMapper;
using Eventix.Application.Dtos.Category.Request;
using Eventix.Application.Dtos.Category.Response;
using Eventix.Application.Services.Internal.Implementations;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;

public class CategoryService
    : GenericService<
        Category,
        CreateCategoryDto,
        UpdateCategoryDto,
        GetCategoryListDto,
        GetCategoryDetailDto>,
      ICategoryService
{
    public CategoryService(
        ICategoryRepository repository,
        IMapper mapper)
        : base(repository, mapper)
    {
    }
}