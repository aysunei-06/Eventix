using Eventix.Application.Services.Internal.Implementations;
using Eventix.Application.Services.Internal.Interfaces;
using Microsoft.Extensions.DependencyInjection;
using System.Reflection;


namespace Eventix.Application
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddApplication(this IServiceCollection services)
        {

            services.AddScoped<ICategoryService, CategoryService>();
           

            services.AddAutoMapper(typeof(DependencyInjection).Assembly);

            services.AddFluentValidationAutoValidation()
                .AddFluentValidationClientsideAdapters().AddValidatorsFromAssembly(Assembly.GetExecutingAssembly());

            return services;
        }
    }
}
