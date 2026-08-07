using Eventix.Application.Services.Background;
using Eventix.Application.Services.External.Implementations;
using Eventix.Application.Services.External.Interfaces;
using Eventix.Application.Services.Internal.Implementations;
using Eventix.Application.Services.Internal.Interfaces;
using FluentValidation;
using FluentValidation.AspNetCore;
using Microsoft.Extensions.DependencyInjection;
using System.Reflection;


namespace Eventix.Application
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddApplication(this IServiceCollection services)
        {

            services.AddScoped<ICategoryService, CategoryService>();
            services.AddScoped<IOrganizerService, OrganizerService>();

            services.AddScoped<IVenueService, VenueService>();
            services.AddScoped<IHallService, HallService>();

            services.AddScoped<ISeatService, SeatService>();
            services.AddScoped<ITokenService, TokenService>();

            services.AddScoped<IEventService, EventService>();
            services.AddScoped<IContactService, ContactService>();

            services.AddScoped<ITicketTypeService, TicketTypeService>();
            services.AddScoped<ITicketService, TicketService>();

            services.AddScoped<IOrderService, OrderService>();
            services.AddScoped<IPaymentService, PaymentService>();

            services.AddScoped<IFavoriteService, FavoriteService>();
            services.AddScoped<IReviewService, ReviewService>();

            services.AddScoped<INotificationService, NotificationService>();
            services.AddScoped<IIdentityService, IdentityService>();

            services.AddScoped<IMailService, MailService>();
            services.AddScoped<IAuthService, AuthService>();

            services.AddScoped<ICartService,CartService>();
            services.AddScoped<IEventNotificationJob, EventNotificationJob>();

            services.AddHttpClient<IGeminiService, GeminiService>();
            services.AddScoped<IChatService, ChatService>();

            services.AddScoped<IQRCodeService, QRCodeService>();
            services.AddScoped<IPdfService, PdfService>();

            services.AddAutoMapper(typeof(DependencyInjection).Assembly);

            services.AddFluentValidationAutoValidation()
                .AddFluentValidationClientsideAdapters().AddValidatorsFromAssembly(Assembly.GetExecutingAssembly());

            return services;
        }
    }
}
