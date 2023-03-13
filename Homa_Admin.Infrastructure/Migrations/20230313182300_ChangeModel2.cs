using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Homa_Admin.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class ChangeModel2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "IndexPageModels");

            migrationBuilder.CreateTable(
                name: "IndexModels",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    URLVideo = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DateCreated = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateModified = table.Column<DateTime>(type: "datetime2", nullable: false),
                    IsHide = table.Column<bool>(type: "bit", nullable: false),
                    DateOfHiding = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedDataBy = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    ModifiedDataBy = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    FirstExtraProperty = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SecondExtraProperty = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ThirdExtraProperty = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FourthExtraProperty = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FifthExtraProperty = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IndexModels", x => x.Id);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "IndexModels");

            migrationBuilder.CreateTable(
                name: "IndexPageModels",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    CreatedDataBy = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    DateCreated = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateModified = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateOfHiding = table.Column<DateTime>(type: "datetime2", nullable: false),
                    FifthExtraProperty = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FirstExtraProperty = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FourthExtraProperty = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IsHide = table.Column<bool>(type: "bit", nullable: false),
                    ModifiedDataBy = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    SecondExtraProperty = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ThirdExtraProperty = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    URLVideo = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IndexPageModels", x => x.Id);
                });
        }
    }
}
