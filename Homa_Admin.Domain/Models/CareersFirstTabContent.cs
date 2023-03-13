using Homa_Admin.Domain.Models.Common;
using System.ComponentModel.DataAnnotations;

namespace Homa_Admin.Domain.Models
{
    public class CareersFirstTabContent : BaseEntity
    {
        #region Properties

        [Display(Name = "FirstDescription")]
        [Required]
        public string FirstDescription { get; set; }


        [Display(Name = "SecondDescription")]
        [Required]
        public string SecondDescription { get; set; }


        [Display(Name = "ThirdDescription")]
        [Required]
        public string ThirdDescription { get; set; }


        [Display(Name = "JobPosition")]
        [Required]
        public string JobPosition { get; set; }


        [Display(Name = "Time")]
        [Required]
        public string Time { get; set; }


        [Display(Name = "Salary")]
        [Required]
        public string Salary { get; set; }


        [Display(Name = "Date")]
        [Required]
        public DateTime Date { get; set; }


        [Display(Name = "Location")]
        [Required]
        public string Location { get; set; }

        #endregion
    }
}
