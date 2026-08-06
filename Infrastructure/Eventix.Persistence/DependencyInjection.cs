using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Eventix.Persistence.Repositories;
using Eventix.Persistence.contexts;
using Eventix.Persistence.Implementations.Repositories;
using Eventix.Domain.Interfaces;
using Eventix.Application.Services.Internal.Interfaces;

namespace Eventix.Persistence
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddPersistence(this IServiceCollection services, IConfiguration configuration)
        {
            services.AddDbContext<AppDBContext>(options =>
            {
                options.UseSqlServer(configuration.GetConnectionString("DefaultConnection"));
            });

            services.AddIdentity<AppUser, IdentityRole<Guid>>(options =>
            {
                options.Password.RequireDigit = true;
                options.Password.RequiredLength = 6;
                options.Password.RequireLowercase = true;
                options.Password.RequireUppercase = true;
                options.Password.RequireNonAlphanumeric = true;
                options.User.RequireUniqueEmail = true;
                options.Lockout.AllowedForNewUsers = true;
                options.Lockout.MaxFailedAccessAttempts = 3;
                options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(1);
            })
            .AddRoles<IdentityRole<Guid>>() 
            .AddEntityFrameworkStores<AppDBContext>()
            .AddDefaultTokenProviders();

            services.AddScoped(typeof(IRepository<>), typeof(Repository<>));
            services.AddScoped<ICartRepository, CartRepository>();

            services.AddScoped<ICategoryRepository, CategoryRepository>();
            services.AddScoped<IOrganizerRepository, OrganizerRepository>();

            services.AddScoped<IOrderRepository, OrderRepository>();
            services.AddScoped<IFavoriteRepository, FavoriteRepository>();

            services.AddScoped<ISeatRepository, SeatRepository>();
            services.AddScoped<ITicketRepository, TicketRepository>();

            services.AddScoped<IVenueRepository, VenueRepository>();
            services.AddScoped<INotificationRepository, NotificationRepository>();

            services.AddScoped<IPaymentRepository, PaymentRepository>();
            services.AddScoped<IReviewRepository, ReviewRepository>();

            services.AddScoped<IHallRepository, HallRepository>();
            services.AddScoped<ITicketTypeRepository, TicketTypeRepository>();

            services.AddScoped<IEventRepository, EventRepository>();
            services.AddScoped<IRefreshTokenRepository, RefreshTokenRepository>();
            services.AddScoped<IContactMessageRepository, ContactMessageRepository>();
            


            return services;
        }
    }
}