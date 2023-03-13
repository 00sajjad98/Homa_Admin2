using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Homa_Admin.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddVieo : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "FirstVideoUrl",
                table: "WorkBrandContents",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "SecondVideoUrl",
                table: "WorkBrandContents",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "FirstVideoUrl",
                table: "WorkBrandContents");

            migrationBuilder.DropColumn(
                name: "SecondVideoUrl",
                table: "WorkBrandContents");
        }
    }
}
