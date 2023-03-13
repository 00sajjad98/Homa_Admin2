using Homa_Admin.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace Homa_Admin.Domain.Models
{
    public class AboutUs : BaseEntity
    {
        #region Properties

        [Display(Name = "FirstParagraph")]
        [Required]
        public string FirstParagraph { get; set; }


        [Display(Name = "SecondParagraph")]
        [Required]
        public string SecondParagraph { get; set; }

        #endregion
    }
}
