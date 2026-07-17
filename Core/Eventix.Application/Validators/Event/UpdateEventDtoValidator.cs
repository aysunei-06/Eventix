using Eventix.Application.Dtos.Event.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Event;

public class UpdateEventValidator : AbstractValidator<UpdateEventDto>
{
    public UpdateEventValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();

        RuleFor(x => x.Title)
            .NotEmpty()
            .MaximumLength(200);

        RuleFor(x => x.Description)
            .NotEmpty()
            .MaximumLength(1000);

        RuleFor(x => x.PosterUrl)
            .NotEmpty();

        RuleFor(x => x.MinPrice)
            .GreaterThanOrEqualTo(0);

        RuleFor(x => x.CategoryId)
            .NotEmpty();

        RuleFor(x => x.OrganizerId)
            .NotEmpty();

        RuleFor(x => x.VenueId)
            .NotEmpty();

        RuleFor(x => x.HallId)
            .NotEmpty();

        RuleFor(x => x.EndDate)
            .GreaterThan(x => x.StartDate);

        RuleFor(x => x.TicketSaleStart)
            .LessThan(x => x.StartDate);

        RuleFor(x => x.TicketSaleEnd)
            .GreaterThan(x => x.TicketSaleStart);
    }
}