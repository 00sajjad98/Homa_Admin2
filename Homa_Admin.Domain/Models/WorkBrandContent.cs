using Homa_Admin.Domain.Models.Common;
using System.ComponentModel.DataAnnotations.Schema;
using System.Diagnostics.CodeAnalysis;

namespace Homa_Admin.Domain.Models
{
    public class WorkBrandContent : BaseEntity
    {
        #region Properties

        public string? WorkBrandId { get; set; }

        public string? Title { get; set; }
        public string? YearNumber { get; set; }

        [AllowNull]
        public string? FirstImageName { get; set; }
        [AllowNull]
        public string? SecondImageName { get; set; }

        [AllowNull]
        public string? FirstImageDescription { get; set; }

        [AllowNull]
        public string? SecondImageDescription { get; set; }


        [AllowNull]
        public string? FirstDescription { get; set; }

        [AllowNull]
        public string? SecondDescription { get; set; }


        [AllowNull]
        public string? FirstVideoUrl { get; set; }

        [AllowNull]
        public string? SecondVideoUrl { get; set; }

        #endregion

        #region NavigationProperties

        [ForeignKey(nameof(WorkBrandId))]
        [InverseProperty(nameof(Models.WorkBrand.WorkBrandContents))]
        public virtual WorkBrand WorkBrand { get; set; }

        #endregion
    }
}
