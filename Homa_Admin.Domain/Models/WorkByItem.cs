using Homa_Admin.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace Homa_Admin.Domain.Models
{
    public class WorkByItem : BaseEntity
    {
        #region MyRegion

        [Display(Name = "ItemName")]
        [Required]
        public string ItemName { get; set; }


        [Display(Name = "Description")]
        [Required]
        public string Description { get; set; }

        #endregion
    }
}
