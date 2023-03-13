using Homa_Admin.Presentation.Models;
using Homa_Admin.Services;
using Homa_Admin.Services.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using SignInResult = Microsoft.AspNetCore.Identity.SignInResult;

namespace Homa_Admin.Presentation.Controllers
{
    public class AuthenticationController : Controller
    {
        private readonly IPhoneNumberService _phoneNumberService;
        private readonly UserManager<IdentityUser> _userManager;
        private readonly IAlertService _alertService;
        private readonly SignInManager<IdentityUser> _signInManager;

        public AuthenticationController(IPhoneNumberService phoneNumberService, UserManager<IdentityUser> userManager, IAlertService alertService, SignInManager<IdentityUser> signInManager)
        {
            _phoneNumberService = phoneNumberService;
            _userManager = userManager;
            _alertService = alertService;
            _signInManager = signInManager;
        }

        #region login

        [HttpGet]
        [Route("Login")]
        public IActionResult Login(string returnUrl)
        {
            if (_signInManager.IsSignedIn(User))
            {
                return Redirect("/");
            }

            TempData["returnUrl"] = (string.IsNullOrEmpty(returnUrl)) ? null : returnUrl;
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Route("Login")]
        public async Task<IActionResult> Login(LoginViewModel viewModel, string returnUrl = "/")
        {
            if (ModelState.IsValid)
            {
                var user = _userManager.Users.FirstOrDefault(e => e.PhoneNumber == viewModel.Mobile);

                if (user == null)
                {
                    TempData["alert"] = _alertService.ShowAlert(SweetAlertIcon.error, "Error ....", "Not Found Any User");
                    return View(viewModel);
                }

                bool checkPassword = await _userManager.CheckPasswordAsync(user, viewModel.Password);

                if (checkPassword == false)
                {
                    TempData["alert"] = _alertService.ShowAlert(SweetAlertIcon.error, "Error ....", "Not Found Any User");
                    return View(viewModel);
                }

                SignInResult signInResult = await _signInManager.PasswordSignInAsync(user, viewModel.Password, true, false);

                if (signInResult == SignInResult.Success)
                {
                    TempData["alert"] = _alertService.ShowAlert(SweetAlertIcon.success, "success", $"Welcome dear  {user.UserName} !");
                    var roles = await _userManager.GetRolesAsync(user);
                    foreach (var role in roles)
                    {
                        ClaimsIdentity cliam = new ClaimsIdentity(new[]
                        {
                             new Claim(ClaimTypes.Role, role),
                             new Claim(ClaimTypes.MobilePhone, user.PhoneNumber.ToString()),
                        });
                        HttpContext.User.AddIdentity(cliam);
                    }

                    if (Url.IsLocalUrl(returnUrl))
                    {
                        return Redirect(returnUrl);
                    }
                    else
                    {
                        return Redirect("/");
                    }
                }
                else
                {
                    TempData["alert"] = _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Unfortunately, your request was rejected by the system");
                    return View(viewModel);
                }
            }
            TempData["alert"] = _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again");
            return View(viewModel);
        }

        #endregion

        #region SignOut

        [HttpPost]
        [Route("SignOut")]
        public async Task<IActionResult> SignOut()
        {
            if (_signInManager.IsSignedIn(User))
            {
                await _signInManager.SignOutAsync();
            }

            return Redirect("/");
        }

        #endregion

        #region Utilities

        public IActionResult IsPhoneNumber(string PhoneNumber)
        {
            if (_phoneNumberService.IsPhoneNumber(PhoneNumber))
            {
                return Json(true);
            }

            return Json("شماره تلفن وارد شده معتبر نمی باشد");
        }

        #endregion

    }
}
