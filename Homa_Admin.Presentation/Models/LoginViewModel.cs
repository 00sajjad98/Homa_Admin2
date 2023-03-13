using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;

namespace Homa_Admin.Presentation.Models
{
    public class LoginViewModel
    {
        [Display(Name = "شماره تلفن همراه")]
        [Required(ErrorMessage = "{0} نمی تواند خالی باشد")]
        [MaxLength(11, ErrorMessage = "شما بیش از حد مجاز کاراکتر وارد کرده اید")]
        [MinLength(11, ErrorMessage = "شما کم تر از حد مجاز کاراکتر وارد کرده اید ")]
        [Phone(ErrorMessage = "تلفن همراه وارد شده معتبر نمی باشد")]
        [Remote("IsPhoneNumber", "Authentication")]
        public string Mobile { get; set; }


        [Display(Name = "کلمه عبور")]
        [Required(ErrorMessage = "{0} نمی تواند خالی باشد")]
        [MaxLength(200, ErrorMessage = "شما بیش از حد مجاز کاراکتر وارد کرده اید")]
        [MinLength(5, ErrorMessage = "شما باید حداقل 5 کاراکتر وارد کنید ")]
        [DataType(DataType.Password)]
        public string Password { get; set; }


        [Display(Name = "مرا به خاطر بسپار")]
        public bool RememberMe { get; set; }
    }
}
