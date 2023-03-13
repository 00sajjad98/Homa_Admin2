using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;

namespace Homa_Admin.Presentation.Models
{
    public class UserForEditViewModel
    {
        public string Id { get; set; }

        [Display(Name = "نام")]
        [Required(AllowEmptyStrings = false, ErrorMessage = "{0} باید مقدار دهی شود")]
        public string UserName { get; set; }

        [Display(Name = "تلفن همراه")]
        [Required(AllowEmptyStrings = false, ErrorMessage = "{0} باید مقدار دهی شود")]
        [MaxLength(11)]
        [Remote("IsPhoneNumber", "User", "AdminPanel")]
        public string PhoneNumber { get; set; }


        [Display(Name = "تایید شماره تلفن")]
        public bool PhoneNumberConfirmed { get; set; }
    }
}
