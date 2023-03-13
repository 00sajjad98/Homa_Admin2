using Homa_Admin.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace Homa_Admin.Domain.Models
{
    public class Careers : BaseEntity
    {
        #region Properties

        [Display(Name = "CareersTitle")]
        [Required]
        public string CareersTitle { get; set; }

        #endregion
    }
}
