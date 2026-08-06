using Eventix.Application.Dtos.Event.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Event;

public class CreateEventValidator : AbstractValidator<CreateEventDto>
{
    public CreateEventValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Event name is required.")
            .MaximumLength(200);

        RuleFor(x => x.Description)
            .NotEmpty().WithMessage("Description is required.")
            .MaximumLength(1000);

        RuleFor(x => x.Poster)
            .NotNull().WithMessage("Poster image is required.");

        RuleFor(x => x.MinPrice)
            .GreaterThanOrEqualTo(0)
            .WithMessage("Minimum price cannot be negative.");

        RuleFor(x => x.CategoryId)
            .NotEmpty();

        RuleFor(x => x.OrganizerId)
            .NotEmpty();

        RuleFor(x => x.VenueId)
            .NotEmpty();

        RuleFor(x => x.HallId)
            .NotEmpty();

        RuleFor(x => x.StartDate)
            .GreaterThan(DateTime.UtcNow)
            .WithMessage("Start date must be in the future.");

        RuleFor(x => x.EndDate)
            .GreaterThan(x => x.StartDate)
            .WithMessage("End date must be after start date.");

        RuleFor(x => x.TicketSaleStart)
            .LessThan(x => x.StartDate)
            .WithMessage("Ticket sale must start before the event.");

        RuleFor(x => x.TicketSaleEnd)
            .GreaterThan(x => x.TicketSaleStart)
            .WithMessage("Ticket sale end must be after ticket sale start.");

        RuleFor(x => x.TicketSaleEnd)
            .LessThanOrEqualTo(x => x.StartDate)
            .WithMessage("Ticket sale must end before the event starts.");

        When(x => x.Poster != null, () =>
        {
            RuleFor(x => x.Poster!.Length)
                .LessThanOrEqualTo(5 * 1024 * 1024)
                .WithMessage("Poster size cannot exceed 5 MB.");

            RuleFor(x => x.Poster!.ContentType)
                .Must(type =>
                    type == "image/jpeg" ||
                    type == "image/png" ||
                    type == "image/webp")
                .WithMessage("Only JPG, PNG or WEBP images are allowed.");
        });
    }
}