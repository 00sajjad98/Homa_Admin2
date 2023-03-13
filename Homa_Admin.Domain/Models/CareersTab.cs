using Homa_Admin.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace Homa_Admin.Domain.Models
{
    public class CareersTab : BaseEntity
    {
        #region Properties

        [Display(Name = "TabTitle")]
        [Required]
        public string TabTitle { get; set; }

        #endregion
    }
}
