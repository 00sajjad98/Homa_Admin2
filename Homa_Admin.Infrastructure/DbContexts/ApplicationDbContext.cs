using Homa_Admin.Domain.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
namespace Homa_Admin.Infrastructure.DbContexts
{
    public class ApplicationDbContext : IdentityDbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {

        }

        #region DbSets
        public virtual DbSet<AboutUs> AboutUs { get; set; }
        public virtual DbSet<Branding> Brandings { get; set; }
        public virtual DbSet<BrandingPhase> BrandingPhases { get; set; }
        public virtual DbSet<Careers> Careers { get; set; }
        public virtual DbSet<CareersTab> CareersTabs { get; set; }
        public virtual DbSet<CareersFirstTabContent> CareersFirstTabs { get; set; }
        public virtual DbSet<WorkBrand> WorkBrands { get; set; }
        public virtual DbSet<WorkBrandContent> WorkBrandContents { get; set; }
        public virtual DbSet<WorkByItem> WorkByItems { get; set; }
        public virtual DbSet<IndexModel> IndexPageModels { get; set; }
        public virtual DbSet<HomeModel> HomeModel{ get; set; }

        #endregion
    }
}
