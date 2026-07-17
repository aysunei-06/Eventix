using Eventix.Application.Exceptions;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.AspNetCore.Hosting;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class CategoryService : ICategoryService
{
    private readonly IMapper _mapper;
    private readonly ICategoryRepository _categoryRepository;

    public CategoryService(
        IMapper mapper,
        ICategoryRepository categoryRepository)
    {
        _mapper = mapper;
        _categoryRepository = categoryRepository;
    }

    public async Task<ApiResponse> CreateAsync(CreateCategoryDto dto)
    {
        bool exist = await _categoryRepository.AnyAsync(x => x.Name == dto.Name);

        if (exist)
            throw new BadRequestException("Category already exists.");

        Category category = _mapper.Map<Category>(dto);

        await _categoryRepository.AddAsync(category);
        await _categoryRepository.SaveChangesAsync();

        return new ApiResponse(201, category, "Category created successfully.");
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var categories = await _categoryRepository.GetAllAsync();

        var data = _mapper.Map<List<GetCategoryListDto>>(categories);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var category = await _categoryRepository.GetByIdAsync(id);

        if (category is null)
            throw new NotFoundException("Category not found.");

        var data = _mapper.Map<GetCategoryDetailDto>(category);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> UpdateAsync(UpdateCategoryDto dto)
    {
        var category = await _categoryRepository.GetByIdAsync(dto.Id);

        if (category is null)
            throw new NotFoundException("Category not found.");

        bool exist = await _categoryRepository.AnyAsync(x => x.Name == dto.Name && x.Id != dto.Id);

        if (exist)
            throw new BadRequestException("Category name already exists.");

        _mapper.Map(dto, category);

        _categoryRepository.Update(category);

        await _categoryRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Category updated successfully.");
    }

    public async Task<ApiResponse> DeleteAsync(Guid id)
    {
        var category = await _categoryRepository.GetByIdAsync(id);

        if (category is null)
            throw new NotFoundException("Category not found.");

        _categoryRepository.Delete(category);

        await _categoryRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Category deleted successfully.");
    }
}