using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Eventix.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class UpdateOrderItem : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_OrderItems_Tickets_TicketId",
                table: "OrderItems");

            migrationBuilder.RenameColumn(
                name: "TicketId",
                table: "OrderItems",
                newName: "SeatId");

            migrationBuilder.RenameIndex(
                name: "IX_OrderItems_TicketId",
                table: "OrderItems",
                newName: "IX_OrderItems_SeatId");

            migrationBuilder.AddForeignKey(
                name: "FK_OrderItems_Seats_SeatId",
                table: "OrderItems",
                column: "SeatId",
                principalTable: "Seats",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_OrderItems_Seats_SeatId",
                table: "OrderItems");

            migrationBuilder.RenameColumn(
                name: "SeatId",
                table: "OrderItems",
                newName: "TicketId");

            migrationBuilder.RenameIndex(
                name: "IX_OrderItems_SeatId",
                table: "OrderItems",
                newName: "IX_OrderItems_TicketId");

            migrationBuilder.AddForeignKey(
                name: "FK_OrderItems_Tickets_TicketId",
                table: "OrderItems",
                column: "TicketId",
                principalTable: "Tickets",
                principalColumn: "Id");
        }
    }
}
