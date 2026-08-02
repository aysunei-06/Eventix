using Eventix.Application.Services.External.Interfaces;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Application.Services.Background
{
    public class EventNotificationJob : IEventNotificationJob
    {
        private readonly IEventRepository _eventRepository;
        private readonly UserManager<AppUser> _userManager;
        private readonly IMailService _mailService;
        private readonly ISignalRNotificationService _signalRNotificationService;

        public EventNotificationJob(IEventRepository eventRepository, UserManager<AppUser> userManager, 
            IMailService mailService, ISignalRNotificationService signalRNotificationService)
        {
            _eventRepository = eventRepository;
            _userManager = userManager;
            _mailService = mailService;
            _signalRNotificationService = signalRNotificationService;
        }

        public async Task NotifyTicketSaleStarted(Guid eventId)
        {
            var entity = await _eventRepository.GetByIdAsync(eventId);

            if (entity == null)
                return;

            var users = _userManager.Users.ToList();

            foreach (var user in users)
            {
                if (string.IsNullOrWhiteSpace(user.Email))
                    continue;

                _mailService.SendMail(
                    user.Email,
                    "🎫 Ticket Sales Started",
                    $"""
            <h2>{entity.Name}</h2>

            <p>Ticket sales have officially started.</p>

            <p>Book your tickets now before they sell out!</p>
            """);
            }

            await _signalRNotificationService.SendToAllAsync(
                $"🎫 Ticket sales started for {entity.Name}"
            );
        }
    }
}
