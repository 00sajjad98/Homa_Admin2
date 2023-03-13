using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Homa_Admin.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class InitialDatabase : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "AboutUs",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    FirstParagraph = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SecondParagraph = table.Column<string>(type: "nvarchar(max)", nullable: false),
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
                    table.PrimaryKey("PK_AboutUs", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "BrandingPhases",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    PhaseTitle = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PhaseContent = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Keywords = table.Column<string>(type: "nvarchar(max)", nullable: false),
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
                    table.PrimaryKey("PK_BrandingPhases", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Brandings",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    BrandingTitle = table.Column<string>(type: "nvarchar(max)", nullable: false),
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
                    table.PrimaryKey("PK_Brandings", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Careers",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    CareersTitle = table.Column<string>(type: "nvarchar(max)", nullable: false),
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
                    table.PrimaryKey("PK_Careers", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "CareersFirstTabs",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    FirstDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SecondDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ThirdDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    JobPosition = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Time = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Salary = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Date = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Location = table.Column<string>(type: "nvarchar(max)", nullable: false),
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
                    table.PrimaryKey("PK_CareersFirstTabs", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "CareersTabs",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    TabTitle = table.Column<string>(type: "nvarchar(max)", nullable: false),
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
                    table.PrimaryKey("PK_CareersTabs", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "WorkBrands",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    BrandTitle = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Items = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ImageName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ImageDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BrandDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    StartCooperation = table.Column<DateTime>(type: "datetime2", nullable: false),
                    EndCooperation = table.Column<string>(type: "nvarchar(max)", nullable: false),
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
                    table.PrimaryKey("PK_WorkBrands", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "WorkBrandContents",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    WorkBrandId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    YearNumber = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FirstImageName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SecondImageName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FirstImageDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SecondImageDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FirstDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SecondDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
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
                    table.PrimaryKey("PK_WorkBrandContents", x => x.Id);
                    table.ForeignKey(
                        name: "FK_WorkBrandContents_WorkBrands_WorkBrandId",
                        column: x => x.WorkBrandId,
                        principalTable: "WorkBrands",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_WorkBrandContents_WorkBrandId",
                table: "WorkBrandContents",
                column: "WorkBrandId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AboutUs");

            migrationBuilder.DropTable(
                name: "BrandingPhases");

            migrationBuilder.DropTable(
                name: "Brandings");

            migrationBuilder.DropTable(
                name: "Careers");

            migrationBuilder.DropTable(
                name: "CareersFirstTabs");

            migrationBuilder.DropTable(
                name: "CareersTabs");

            migrationBuilder.DropTable(
                name: "WorkBrandContents");

            migrationBuilder.DropTable(
                name: "WorkBrands");
        }
    }
}
