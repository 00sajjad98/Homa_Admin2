using Homa_Admin.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace Homa_Admin.Domain.Models
{
    public class Branding : BaseEntity
    {
        #region Properties

        [Display(Name = "Branding Title")]
        [Required]
        public string BrandingTitle { get; set; }

        #endregion
    }
}
