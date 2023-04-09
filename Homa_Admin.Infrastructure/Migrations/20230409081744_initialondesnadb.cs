using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Homa_Admin.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class initialondesnadb : Migration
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
                name: "AspNetRoles",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    NormalizedName = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    ConcurrencyStamp = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetRoles", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "AspNetUsers",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    UserName = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    NormalizedUserName = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    Email = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    NormalizedEmail = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                    EmailConfirmed = table.Column<bool>(type: "bit", nullable: false),
                    PasswordHash = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SecurityStamp = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ConcurrencyStamp = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PhoneNumber = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PhoneNumberConfirmed = table.Column<bool>(type: "bit", nullable: false),
                    TwoFactorEnabled = table.Column<bool>(type: "bit", nullable: false),
                    LockoutEnd = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: true),
                    LockoutEnabled = table.Column<bool>(type: "bit", nullable: false),
                    AccessFailedCount = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetUsers", x => x.Id);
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

            migrationBuilder.CreateTable(
                name: "IndexPageModels",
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
                    table.PrimaryKey("PK_IndexPageModels", x => x.Id);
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
                name: "WorkByItems",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ItemName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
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
                    table.PrimaryKey("PK_WorkByItems", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "AspNetRoleClaims",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    RoleId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ClaimType = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ClaimValue = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetRoleClaims", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AspNetRoleClaims_AspNetRoles_RoleId",
                        column: x => x.RoleId,
                        principalTable: "AspNetRoles",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "AspNetUserClaims",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ClaimType = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ClaimValue = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetUserClaims", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AspNetUserClaims_AspNetUsers_UserId",
                        column: x => x.UserId,
                        principalTable: "AspNetUsers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "AspNetUserLogins",
                columns: table => new
                {
                    LoginProvider = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ProviderKey = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ProviderDisplayName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    UserId = table.Column<string>(type: "nvarchar(450)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetUserLogins", x => new { x.LoginProvider, x.ProviderKey });
                    table.ForeignKey(
                        name: "FK_AspNetUserLogins_AspNetUsers_UserId",
                        column: x => x.UserId,
                        principalTable: "AspNetUsers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "AspNetUserRoles",
                columns: table => new
                {
                    UserId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    RoleId = table.Column<string>(type: "nvarchar(450)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetUserRoles", x => new { x.UserId, x.RoleId });
                    table.ForeignKey(
                        name: "FK_AspNetUserRoles_AspNetRoles_RoleId",
                        column: x => x.RoleId,
                        principalTable: "AspNetRoles",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_AspNetUserRoles_AspNetUsers_UserId",
                        column: x => x.UserId,
                        principalTable: "AspNetUsers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "AspNetUserTokens",
                columns: table => new
                {
                    UserId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    LoginProvider = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Value = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AspNetUserTokens", x => new { x.UserId, x.LoginProvider, x.Name });
                    table.ForeignKey(
                        name: "FK_AspNetUserTokens_AspNetUsers_UserId",
                        column: x => x.UserId,
                        principalTable: "AspNetUsers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "WorkBrandContents",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    WorkBrandId = table.Column<string>(type: "nvarchar(450)", nullable: true),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    YearNumber = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FirstImageName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SecondImageName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FirstImageDescription = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SecondImageDescription = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FirstDescription = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SecondDescription = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FirstVideoUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SecondVideoUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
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
                        principalColumn: "Id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_AspNetRoleClaims_RoleId",
                table: "AspNetRoleClaims",
                column: "RoleId");

            migrationBuilder.CreateIndex(
                name: "RoleNameIndex",
                table: "AspNetRoles",
                column: "NormalizedName",
                unique: true,
                filter: "[NormalizedName] IS NOT NULL");

            migrationBuilder.CreateIndex(
                name: "IX_AspNetUserClaims_UserId",
                table: "AspNetUserClaims",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_AspNetUserLogins_UserId",
                table: "AspNetUserLogins",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_AspNetUserRoles_RoleId",
                table: "AspNetUserRoles",
                column: "RoleId");

            migrationBuilder.CreateIndex(
                name: "EmailIndex",
                table: "AspNetUsers",
                column: "NormalizedEmail");

            migrationBuilder.CreateIndex(
                name: "UserNameIndex",
                table: "AspNetUsers",
                column: "NormalizedUserName",
                unique: true,
                filter: "[NormalizedUserName] IS NOT NULL");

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
                name: "AspNetRoleClaims");

            migrationBuilder.DropTable(
                name: "AspNetUserClaims");

            migrationBuilder.DropTable(
                name: "AspNetUserLogins");

            migrationBuilder.DropTable(
                name: "AspNetUserRoles");

            migrationBuilder.DropTable(
                name: "AspNetUserTokens");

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
                name: "HomeModel");

            migrationBuilder.DropTable(
                name: "IndexPageModels");

            migrationBuilder.DropTable(
                name: "WorkBrandContents");

            migrationBuilder.DropTable(
                name: "WorkByItems");

            migrationBuilder.DropTable(
                name: "AspNetRoles");

            migrationBuilder.DropTable(
                name: "AspNetUsers");

            migrationBuilder.DropTable(
                name: "WorkBrands");
        }
    }
}
