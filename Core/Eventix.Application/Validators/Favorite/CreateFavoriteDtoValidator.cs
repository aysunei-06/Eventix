using Eventix.Application.Dtos.Favorite.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Favorite;

public class CreateFavoriteDtoValidator : AbstractValidator<CreateFavoriteDto>
{
    public CreateFavoriteDtoValidator()
    {
        RuleFor(x => x.EventId)
            .NotEmpty()
            .WithMessage("Event is required.");
    }
}