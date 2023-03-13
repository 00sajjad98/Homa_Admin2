using Homa_Admin.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Homa_Admin.Domain.Models
{
    public class WorkBrand : BaseEntity
    {
        #region Ctor

        public WorkBrand()
        {
            WorkBrandContents = new HashSet<WorkBrandContent>();
        }

        #endregion

        #region Properties

        [Display(Name = "BrandTitle")]
        [Required]
        public string BrandTitle { get; set; }


        [Display(Name = "Items")]
        [Required]
        public string Items { get; set; }


        [Display(Name = "ImageName")]
        [Required]
        public string ImageName { get; set; }


        [Display(Name = "ImageDescription")]
        [Required]
        public string ImageDescription { get; set; }


        [Display(Name = "BrandDescription")]
        [Required]
        public string BrandDescription { get; set; }


        [Display(Name = "StartCooperation")]
        [Required]
        public DateTime StartCooperation { get; set; }


        [Display(Name = "EndCooperation")]
        [Required]
        public string EndCooperation { get; set; }

        #endregion

        #region NavigationProperties

        [InverseProperty(nameof(WorkBrandContent.WorkBrand))]
        public virtual ICollection<WorkBrandContent> WorkBrandContents { get; set; }

        #endregion
    }
}
