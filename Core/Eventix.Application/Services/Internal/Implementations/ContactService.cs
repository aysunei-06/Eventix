using System.Text;
using Eventix.Application.Dtos.Contact.Request;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Interfaces.Repositories;

namespace Eventix.Application.Services.Internal.Implementations;

public class ContactService : IContactService
{
    private readonly IContactMessageRepository _contactMessageRepository;
    private readonly IMailService _mailService;

    public ContactService(
        IContactMessageRepository contactMessageRepository,
        IMailService mailService)
    {
        _contactMessageRepository = contactMessageRepository;
        _mailService = mailService;
    }

    public async Task SendMessageAsync(SendContactMessageDto dto)
    {
        var contactMessage = new ContactMessage
        {
            Name = dto.Name,
            Email = dto.Email,
            Subject = dto.Subject,
            Message = dto.Message
        };

        await _contactMessageRepository.AddAsync(contactMessage);
        await _contactMessageRepository.SaveChangesAsync();

        var body = $@"
            <h2>New Contact Message</h2>

            <p><strong>Name:</strong> {dto.Name}</p>

            <p><strong>Email:</strong> {dto.Email}</p>

            <p><strong>Subject:</strong> {dto.Subject}</p>

            <p><strong>Message:</strong></p>

            <p>{dto.Message}</p>";

        await Task.Run(() =>
            _mailService.SendMail(
                "aysunisk06@gmail.com", 
                dto.Subject,
                body));
    }
}