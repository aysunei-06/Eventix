using Eventix.Application.Dtos.Chat.Request;
using Shopify.Application.Responses;

public interface IChatService
{
    Task<ApiResponse> AskAsync(ChatRequestDto dto);
}