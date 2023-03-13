using System.ComponentModel.DataAnnotations;

namespace Homa_Admin.Presentation.Models
{
    public class UserRoleViewModel
    {
        #region Properties


        public string Id { get; set; }

        [Display(Name = "نام نقش")]
        [Required(AllowEmptyStrings = false, ErrorMessage = "{0} نمی تواند خالی باشد")]
        [MaxLength(20, ErrorMessage = "شما بیشتر از حد مجاز کاراکتر وارد کرده اید")]
        public string Name { get; set; }


        [Display(Name = "تاریخ ایجاد")]
        public DateTime DateCreated { get; set; }

        #endregion
    }
}
