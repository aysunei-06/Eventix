using Eventix.Application.Dtos.Auth.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Auth;

public class ForgotPasswordValidator : AbstractValidator<ForgetPasswordDto>
{
    public ForgotPasswordValidator()
    {
        RuleFor(x => x.Email)
            .NotEmpty()
            .EmailAddress();
    }
}