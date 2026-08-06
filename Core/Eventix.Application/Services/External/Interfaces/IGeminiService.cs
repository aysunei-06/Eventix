namespace Eventix.Application.Services.External.Interfaces;

public interface IGeminiService
{
    Task<string> GenerateResponseAsync(string prompt);
}