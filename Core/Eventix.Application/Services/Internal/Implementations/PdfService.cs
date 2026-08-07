using Eventix.Application.Services.Internal.Interfaces;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace Eventix.Application.Services.Internal.Implementations;

public class PdfService : IPdfService
{
    public byte[] GenerateTicketPdf(
        string eventName,
        DateTime eventDate,
        string seat,
        string ticketNumber,
        byte[] qrCode)
    {
        return Document.Create(container =>
        {
            container.Page(page =>
            {
                page.Margin(30);

                page.Header()
                    .Text("EVENTIX TICKET")
                    .FontSize(24)
                    .Bold()
                    .FontColor(Colors.Blue.Medium);

                page.Content().Column(column =>
                {
                    column.Spacing(10);

                    column.Item().Text($"Event: {eventName}");
                    column.Item().Text($"Date: {eventDate:dd.MM.yyyy HH:mm}");
                    column.Item().Text($"Seat: {seat}");
                    column.Item().Text($"Ticket No: {ticketNumber}");

                    column.Item().PaddingTop(20);

                    column.Item()
                        .AlignCenter()
                        .Image(qrCode);
                });

                page.Footer()
                    .AlignCenter()
                    .Text("Thank you for choosing Eventix!");
            });
        }).GeneratePdf();
    }
}