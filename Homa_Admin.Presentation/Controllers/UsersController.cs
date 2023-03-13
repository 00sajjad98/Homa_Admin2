using Homa_Admin.Infrastructure.DbContexts;
using Homa_Admin.Presentation.Models;
using Homa_Admin.Services;
using Homa_Admin.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Homa_Admin.Presentation.Controllers
{
    [Route("Admin/Users")]
    [Authorize]
    public class UsersController : Controller
    {
        private readonly UserManager<IdentityUser> _userManager;
        private readonly IAlertService _alertService;
        private readonly IImageUploadService _imageUploadService;
        private readonly IPhoneNumberService _phoneNumberService;
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly ApplicationDbContext _dbContext;


        public UsersController(UserManager<IdentityUser> userManager, IAlertService alertService,
            IImageUploadService imageUploadService, IPhoneNumberService phoneNumberService,
            RoleManager<IdentityRole> roleManager, ApplicationDbContext dbContext)
        {
            _userManager = userManager;
            _alertService = alertService;
            _imageUploadService = imageUploadService;
            _phoneNumberService = phoneNumberService;
            _roleManager = roleManager;
            _dbContext = dbContext;
        }

        #region ListOfUsers

        public async Task<IActionResult> Index()
        {
            List<IdentityUser> Users = await _userManager.Users.ToListAsync();
            List<IdentityRole> roles = await _roleManager.Roles.ToListAsync();
            var usersRole = await _dbContext.UserRoles.ToListAsync();
            List<UsersRoleViewModel> usersRoleViewModels = new List<UsersRoleViewModel>();
            foreach (var user in Users)
            {
                usersRoleViewModels.Add(new UsersRoleViewModel()
                {
                    UserId = user.Id,
                    Roles = roles.Where(e => usersRole.Any(f => f.UserId == user.Id && f.RoleId == e.Id))
                        .Select(e => e.Name).ToList()
                });
            }

            TempData["userrole"] = usersRoleViewModels;

            List<UserViewModel> viewModel = new List<UserViewModel>();

            foreach (var user in Users)
            {
                viewModel.Add(new UserViewModel()
                {
                    Id = user.Id,
                    UserName = user.UserName,
                    PhoneNumber = user.PhoneNumber,
                    PhoneNumberConfirmed = user.PhoneNumberConfirmed
                });
            }

            return View(viewModel);
        }

        #endregion

        #region CreateUser

        [Route("CreateUser")]
        public IActionResult CreateUser()
        {
            return PartialView("CreateUser");
        }

        [HttpPost]
        [Route("CreateUser")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Created(UserViewModel viewModel)
        {
            if (string.IsNullOrEmpty(viewModel.UserName) || string.IsNullOrEmpty(viewModel.Password) || string.IsNullOrEmpty(viewModel.PhoneNumber))
            {
                TempData["Alert"] = _alertService.ShowAlert(SweetAlertIcon.error, "Error ...",
                    "Try Again ...");
                return RedirectToAction(nameof(Index));
            }
            var user = new IdentityUser()
            {
                PhoneNumber = viewModel.PhoneNumber,
                PhoneNumberConfirmed = viewModel.PhoneNumberConfirmed,
                UserName = viewModel.UserName
            };
            user.Id = Guid.NewGuid().ToString();
            user.PhoneNumberConfirmed = true;
            await _userManager.AddPasswordAsync(user, viewModel.Password);
            IdentityResult restResult = await _userManager.CreateAsync(user);
            if (restResult == IdentityResult.Success)
            {
                TempData["Alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.success, "Success",
                        "The registration operation was successfully carried out");
            }
            else
            {
                TempData["Alert"] = _alertService.ShowAlert(SweetAlertIcon.error, "Error ...",
                    "Try Again ...");
            }
            return RedirectToAction(nameof(Index));
        }

        #endregion

        #region UpdateUser

        [HttpGet]
        [Route("EditUser/{id}")]
        public async Task<IActionResult> Edit(string id)
        {
            if (string.IsNullOrEmpty(id))
            {
                return NotFound();
            }

            var user = await _userManager.FindByIdAsync(id);

            if (user is null)
            {
                return NotFound();
            }

            var viewModel = new UserForEditViewModel()
            {
                UserName = user.UserName,
                PhoneNumber = user.PhoneNumber,
                PhoneNumberConfirmed = user.PhoneNumberConfirmed,
                Id = user.Id
            };
            return PartialView(viewModel);
        }


        [HttpPost]
        [ValidateAntiForgeryToken]
        [Route("EditUser")]
        public async Task<IActionResult> Edited(UserForEditViewModel viewModel)
        {
            var user = await _userManager.FindByIdAsync(viewModel.Id);
            user.UserName = viewModel.UserName;
            user.PhoneNumber = viewModel.PhoneNumber;
            user.PhoneNumberConfirmed = viewModel.PhoneNumberConfirmed;
            IdentityResult result = await _userManager.UpdateAsync(user);
            if (result == IdentityResult.Success)
            {
                TempData["Alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.success, "Success",
                        "The registration operation was successfully carried out");
            }
            else
            {
                TempData["Alert"] = _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Try Again ...");
            }

            return RedirectToAction(nameof(Index));
        }

        #endregion

        #region DeleteUser

        [Route("DeleteUser/{id}")]
        [HttpGet]
        public async Task<IActionResult> DeleteUser(string id)
        {
            if (string.IsNullOrEmpty(id))
            {
                return NotFound();
            }

            var user = await _userManager.FindByIdAsync(id);

            if (user is null)
            {
                return NotFound();
            }

            return PartialView(user);
        }


        [Route("DeleteUser")]
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteUsers(IdentityUser viewModel)
        {
            var user = await _userManager.FindByIdAsync(viewModel.Id);
            IdentityResult result = await _userManager.DeleteAsync(user);
            if (result == IdentityResult.Success)
            {
                TempData["Alert"] = _alertService.ShowAlert(SweetAlertIcon.success, "Success",
                    "The registration operation was successfully carried out");
            }
            else
            {
                TempData["Alert"] = _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Try Again ...");
            }

            return RedirectToAction(nameof(Index));
        }

        #endregion

        #region UserRoles

        [Route("UserRole/{id}")]
        [HttpGet]
        public async Task<IActionResult> UserRole(string id)
        {
            if (string.IsNullOrEmpty(id))
            {
                return NotFound();
            }

            var user = await _userManager.FindByIdAsync(id);

            if (user is null)
            {
                return NotFound();
            }

            TempData["userRoles"] = await _userManager.GetRolesAsync(user);
            List<IdentityRole> roles = await _roleManager.Roles.ToListAsync();
            TempData["userId"] = id;
            return PartialView(roles);
        }


        [HttpPost]
        [ValidateAntiForgeryToken]
        [Route("UserRole")]
        public async Task<IActionResult> UserRoles(List<string> roleNames, string userId)
        {
            if (roleNames is not null && roleNames.Any())
            {
                var user = await _userManager.FindByIdAsync(userId);
                List<string> currentRoles = (List<string>)await _userManager.GetRolesAsync(user);

                List<string> addRoles = roleNames.Where(f => !currentRoles.Any(e => e == f)).Select(e => e).ToList();
                List<string> deleteRoles = currentRoles.Where(f => !roleNames.Any(e => e == f)).Select(e => e).ToList();
                await _userManager.RemoveFromRolesAsync(user, deleteRoles);
                await _userManager.AddToRolesAsync(user, addRoles);
                TempData["Alert"] = _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The registration operation was successfully carried out");
                return RedirectToAction(nameof(Index));
            }

            TempData["alert"] = _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Try Again ...");
            return RedirectToAction(nameof(Index));
        }

        #endregion

        #region Utilities
        [Route("IsPhoneNumber")]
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