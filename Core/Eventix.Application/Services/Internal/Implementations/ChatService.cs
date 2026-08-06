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

    public ChatService(
        IGeminiService geminiService,
        IEventRepository eventRepository)
    {
        _geminiService = geminiService;
        _eventRepository = eventRepository;
    }
    public async Task<ApiResponse> AskAsync(ChatRequestDto dto)
    {
        var events = await _eventRepository.GetAllAsync();

        string eventInfo = string.Join("\n", events.Select(x =>
            $"""
        Event: {x.Name}
        Start: {x.StartDate}
        End: {x.EndDate}
        Minimum Price: {x.MinPrice}
        """));

        string prompt =
            $"""
            You are Eventix AI.

            Your job is to answer questions only about Eventix.

            Rules:
            - Reply in the SAME language as the user's question.
            - If the user writes in Azerbaijani, answer in Azerbaijani.
            - If the user writes in English, answer in English.
            - If the user writes in Turkish, answer in Turkish.
            - Use only the event information provided below.
            - If the requested information is not available, say that the information is not available.

            Event Information:

            {eventInfo}

            User Question:

            {dto.Message}
            """;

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