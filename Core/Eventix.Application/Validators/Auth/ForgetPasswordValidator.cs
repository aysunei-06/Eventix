using Eventix.Application.Dtos.Auth.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Auth;

public class ForgetPasswordValidator : AbstractValidator<ForgetPasswordDto>
{
    public ForgetPasswordValidator()
    {
        RuleFor(x => x.Email)
            .NotEmpty().WithMessage("Email is required.")
            .EmailAddress().WithMessage("Invalid email address.");
    }
}