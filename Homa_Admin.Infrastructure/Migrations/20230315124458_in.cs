using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Homa_Admin.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class @in : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_IndexModels",
                table: "IndexModels");

            migrationBuilder.RenameTable(
                name: "IndexModels",
                newName: "IndexPageModels");

            migrationBuilder.AddPrimaryKey(
                name: "PK_IndexPageModels",
                table: "IndexPageModels",
                column: "Id");

            migrationBuilder.CreateTable(
                name: "HomeModel",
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
                    table.PrimaryKey("PK_HomeModel", x => x.Id);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "HomeModel");

            migrationBuilder.DropPrimaryKey(
                name: "PK_IndexPageModels",
                table: "IndexPageModels");

            migrationBuilder.RenameTable(
                name: "IndexPageModels",
                newName: "IndexModels");

            migrationBuilder.AddPrimaryKey(
                name: "PK_IndexModels",
                table: "IndexModels",
                column: "Id");
        }
    }
}
