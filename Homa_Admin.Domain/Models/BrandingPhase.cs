using Homa_Admin.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace Homa_Admin.Domain.Models
{
    public class BrandingPhase : BaseEntity
    {
        #region Properties

        [Display(Name = "PhaseTitle")]
        [Required]
        public string PhaseTitle { get; set; }


        [Display(Name = "PhaseContent")]
        [Required]
        public string PhaseContent { get; set; }


        [Display(Name = "Keywords")]
        [Required]
        public string Keywords { get; set; }

        #endregion
    }
}
