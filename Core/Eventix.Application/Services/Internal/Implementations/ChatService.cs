using Eventix.Application.Dtos.Chat.Request;
using Eventix.Application.Services.External.Interfaces;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Interfaces.Repositories;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class ChatService : IChatService
{
    private readonly IGeminiService _geminiService;
    private readonly IEventRepository _eventRepository;
    private readonly ITicketTypeRepository _ticketTypeRepository;
    private readonly ISeatRepository _seatRepository;

    public ChatService(
        IGeminiService geminiService,
        IEventRepository eventRepository,
        ITicketTypeRepository ticketTypeRepository,
        ISeatRepository seatRepository)
    {
        _geminiService = geminiService;
        _eventRepository = eventRepository;
        _ticketTypeRepository = ticketTypeRepository;
        _seatRepository = seatRepository;
    }
    public async Task<ApiResponse> AskAsync(ChatRequestDto dto)
    {
        var message = dto.Message.Trim();
        var lowerMessage = message.ToLower();

        // Load all events once
        var events = await _eventRepository.GetAllAsync();

        #region Greetings

        if (lowerMessage is "hi" or "hello" or "hey")
        {
            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response = "👋 Hello! Welcome to Eventix. How can I help you today?"
                }
            };
        }

        if (lowerMessage is "salam" or "salamlar")
        {
            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response = "👋 Salam! Eventix AI-yə xoş gəlmisiniz. Sizə necə kömək edə bilərəm?"
                }
            };
        }

        if (lowerMessage.Contains("how are you"))
        {
            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response = "😊 I'm doing great! I'm ready to help you with events, tickets and venues."
                }
            };
        }

        if (lowerMessage.Contains("necəsən") || lowerMessage.Contains("necesen"))
        {
            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response = "😊 Çox sağ ol! Mən yaxşıyam. Eventix haqqında istənilən sualını cavablandıra bilərəm."
                }
            };
        }

        if (lowerMessage.Contains("who are you"))
        {
            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response = "🤖 I'm Eventix AI Assistant. I can help you find events, ticket prices, venues and answer any Eventix related questions."
                }
            };
        }

        if (lowerMessage.Contains("kimsən") || lowerMessage.Contains("kimsen"))
        {
            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response = "🤖 Mən Eventix AI Assistantam. Mən tədbirlər, biletlər, qiymətlər və Eventix platforması haqqında kömək edə bilərəm."
                }
            };
        }

        if (lowerMessage.Contains("thank") || lowerMessage.Contains("thanks"))
        {
            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response = "😊 You're welcome! Enjoy your event! 🎉"
                }
            };
        }

        if (lowerMessage.Contains("təşəkkür") || lowerMessage.Contains("tesekkur"))
        {
            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response = "😊 Siz sağ olun! Başqa sualınız olsa, mən buradayam."
                }
            };
        }

        if (lowerMessage is "bye" or "goodbye")
        {
            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response = "👋 Goodbye! Have a wonderful day."
                }
            };
        }

        if (lowerMessage == "sağ ol" || lowerMessage == "sag ol")
        {
            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response = "👋 Sağ olun! Gözəl gün arzulayıram."
                }
            };
        }
        #region Event Search
        

        // Today's Events
        if (lowerMessage.Contains("today") ||
            lowerMessage.Contains("today's") ||
            lowerMessage.Contains("bu gün") ||
            lowerMessage.Contains("bugün"))
        {
            var today = DateTime.Today;

            var todayEvents = events
                .Where(x => x.StartDate.Date == today)
                .OrderBy(x => x.StartDate)
                .ToList();

            if (!todayEvents.Any())
            {
                return new ApiResponse
                {
                    StatusCode = 200,
                    Data = new
                    {
                        Response = "📅 There are no events today."
                    }
                };
            }

            string response = "📅 Today's Events\n\n";

            foreach (var e in todayEvents)
            {
                response +=
                    $"""
                🎫 {e.Name}
                📅 {e.StartDate:dd MMM yyyy HH:mm}
                💰 From {e.MinPrice} ₼

                """;
                        }

            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response = response
                }
            };
        }
        #endregion

        // Cheapest Event
        if (lowerMessage.Contains("cheapest") ||
            lowerMessage.Contains("cheap") ||
            lowerMessage.Contains("ucuz"))
        {
            var cheapest = events
                .OrderBy(x => x.MinPrice)
                .FirstOrDefault();

            if (cheapest == null)
            {
                return new ApiResponse
                {
                    StatusCode = 200,
                    Data = new
                    {
                        Response = "No events found."
                    }
                };
            }

            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response =
                        $"""
                    💰 Cheapest Event

                    🎫 {cheapest.Name}

                    📅 {cheapest.StartDate:dd MMM yyyy}

                    💵 Price: {cheapest.MinPrice} ₼
                    """
                }
            };
        }

        // Most Expensive Event
        if (lowerMessage.Contains("expensive") ||
            lowerMessage.Contains("most expensive") ||
            lowerMessage.Contains("bahalı"))
        {
            var expensive = events
                .OrderByDescending(x => x.MinPrice)
                .FirstOrDefault();

            if (expensive == null)
            {
                return new ApiResponse
                {
                    StatusCode = 200,
                    Data = new
                    {
                        Response = "No events found."
                    }
                };
            }

            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response =
                            $"""
                        💎 Most Expensive Event

                        🎫 {expensive.Name}

                        📅 {expensive.StartDate:dd MMM yyyy}

                        💵 Price: {expensive.MinPrice} ₼
                        """
                }
            };
        }

        // Search Event by Name
        var matchedEvent = events.FirstOrDefault(x =>
            x.Name.Contains(message, StringComparison.OrdinalIgnoreCase));

        if (matchedEvent != null)
        {
            return new ApiResponse
            {
                StatusCode = 200,
                Data = new
                {
                    Response =
                            $"""
                        🎫 Event Found

                        Name: {matchedEvent.Name}

                        📅 {matchedEvent.StartDate:dd MMM yyyy HH:mm}

                        💵 Price: {matchedEvent.MinPrice} ₼
                        """
                }
            };
        }
        string eventInfo = string.Join("\n", events.Select(x =>
            $"""
                Event: {x.Name}
                Start: {x.StartDate}
                End: {x.EndDate}
                Minimum Price: {x.MinPrice}
                """));

        string prompt =
        $"""
            You are Eventix AI Assistant.

            Your job is to answer ONLY questions related to Eventix.

            You can help users with:
            - Events
            - Tickets
            - Prices
            - Venues
            - Organizers
            - Categories
            - Seats
            - Halls

            Rules:

            - Always answer in the SAME language as the user's question.
            - Be friendly and professional.
            - If the user greets you, greet them.
            - If the user thanks you, reply politely.
            - If the user asks who you are, introduce yourself.
            - If the question is unrelated to Eventix, politely say:
              "I'm Eventix AI and I can only answer questions related to Eventix."

            Available Events:

            {eventInfo}

            User Question:

            {dto.Message}
            """;
        #endregion
        var answer = await _geminiService.GenerateResponseAsync(prompt);

        return new ApiResponse
        {
            StatusCode = 200,
            Data = new
            {
                Response = answer
            }
        };
    }
}