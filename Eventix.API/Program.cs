using Eventix.API.Hubs;
using Eventix.API.Middlewares;
using Eventix.API.Services;
using Eventix.Application;
using Eventix.Application.Services.External.Interfaces;
using Eventix.Application.Settings;
using Eventix.Persistence;
using Eventix.Persistence.Seed;
using Hangfire;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;
using QuestPDF.Infrastructure;
using System.Text;

namespace Eventix.API
{
    public class Program
    {
        public static async Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);
            QuestPDF.Settings.License = LicenseType.Community;

            // Add services to the container.
            builder.Services.AddControllers();
            builder.Services.AddHangfire(config =>
             config.UseSqlServerStorage(
                builder.Configuration.GetConnectionString("DefaultConnection")));

            builder.Services.AddHangfireServer();
            builder.Services.AddEndpointsApiExplorer();

            builder.Services.Configure<StripeSettings>(
            builder.Configuration.GetSection("Stripe"));
            builder.Services.Configure<GeminiSettings>(
            builder.Configuration.GetSection("Gemini"));
            builder.Services.AddSwaggerGen(options =>
            {
                options.SwaggerDoc("v1", new OpenApiInfo { Title = "Eventix API", Version = "v1" });

                // 1. Define the scheme
                options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
                {
                    Name = "Authorization",
                    Description = "JWT Authorization header using the Bearer scheme. Enter your token below.",
                    In = ParameterLocation.Header,
                    Type = SecuritySchemeType.Http,
                    Scheme = "Bearer",
                    BearerFormat = "JWT"
                });

                // 2. Add Security Requirement using the document lambda
                options.AddSecurityRequirement(document => new OpenApiSecurityRequirement
                {
                    [new OpenApiSecuritySchemeReference("Bearer", document)] = new List<string>()
                });
            });

            builder.Services.AddApplication();
            builder.Services.AddPersistence(builder.Configuration);

            builder.Services.Configure<JwtSettings>(
                builder.Configuration.GetSection("JwtSettings"));

            builder.Services
                .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
                .AddJwtBearer(options =>
                {
                    options.TokenValidationParameters = new TokenValidationParameters
                    {
                        ValidateIssuer = true,
                        ValidateAudience = true,
                        ValidateLifetime = true,
                        ValidateIssuerSigningKey = true,

                        ValidIssuer = builder.Configuration["JwtSettings:Issuer"],
                        ValidAudience = builder.Configuration["JwtSettings:Audience"],

                        IssuerSigningKey = new SymmetricSecurityKey(
                            Encoding.UTF8.GetBytes(builder.Configuration["JwtSettings:SecurityKey"]!)),

                        ClockSkew = TimeSpan.Zero
                    };
                });


            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowReactApp",
                    policyBuilder => policyBuilder
                        .WithOrigins("http://localhost:5173")
                        .AllowAnyMethod()
                        .AllowAnyHeader()
                        .AllowCredentials());
            });


            builder.Services.AddSignalR();
            builder.Services.AddScoped<ISignalRNotificationService, SignalRNotificationService>();

            var app = builder.Build();

            app.UseStaticFiles();

            app.UseCors("AllowReactApp");

            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseMiddleware<ExceptionMiddleware>();

            app.UseHttpsRedirection();

            app.UseAuthentication();

            app.UseAuthorization();

            app.UseHangfireDashboard("/hangfire");

            app.MapHangfireDashboard();

            app.MapControllers();

            app.MapHub<NotificationHub>("/notificationHub");

            app.MapHub<SeatHub>("/seatHub");

            using (var scope = app.Services.CreateScope())
            {
                var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole<Guid>>>();
                await RoleSeeder.SeedAsync(roleManager);
            }

            app.Run();
        }
    }
}