using Homa_Admin.Presentation.Models;
using Homa_Admin.Services;
using Homa_Admin.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Homa_Admin.Presentation.Controllers
{
    [Authorize]
    public class RoleController : Controller
    {
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly UserManager<IdentityUser> _userManager;
        private readonly IAlertService _alertService;

        public RoleController(RoleManager<IdentityRole> roleManager, UserManager<IdentityUser> userManager, IAlertService alertService)
        {
            _roleManager = roleManager;
            _userManager = userManager;
            _alertService = alertService;
        }


        #region ListOfRoles

        [Route("Admin/Roles")]
        public async Task<IActionResult> Index()
        {
            List<IdentityRole> roles = await _roleManager.Roles.ToListAsync();
            List<UserRoleViewModel> viewModels = new List<UserRoleViewModel>();
            foreach (var role in roles)
            {
                viewModels.Add(new UserRoleViewModel()
                {
                    Id = role.Id,
                    Name = role.Name,
                });
            }
            return View(viewModels);
        }

        #endregion

        #region CreateRole

        [HttpGet]
        [Route("Admin/Roles/Create")]

        public IActionResult CreateRole()
        {
            return PartialView(new UserRoleViewModel());
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Route("Admin/Roles/Create")]
        public async Task<IActionResult> CreateRole(UserRoleViewModel viewModel)
        {
            if (string.IsNullOrEmpty(viewModel.Name))
            {
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again");
                return RedirectToAction(nameof(Index));

            }
            viewModel.DateCreated = DateTime.Now;
            viewModel.Id = Guid.NewGuid().ToString();
            IdentityRole role = new IdentityRole()
            {
                Name = viewModel.Name,
                Id = viewModel.Id,
            };

            var result = await _roleManager.Roles.AnyAsync(e => e.Name.Equals(viewModel.Name.ToString()));
            if (result)
            {
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "The operation failed. The reason is that the name of the role is duplicated");
            }
            else
            {
                if (await _roleManager.CreateAsync(role) == IdentityResult.Success)
                {
                    TempData["alert"] =
                        _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The registration operation was successfully carried out");
                }
                else
                {
                    TempData["alert"] =
                        _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Try Again ...");
                }
            }

            return RedirectToAction(nameof(Index));
        }
        #endregion

        #region UpdateRole
        [HttpGet]
        [Route("Admin/Roles/Edit/{roleId}")]
        public async Task<IActionResult> EditRole(string roleId)
        {
            if (string.IsNullOrEmpty(roleId))
            {
                return NotFound();
            }

            IdentityRole role = await _roleManager.FindByIdAsync(roleId);

            if (role is null)
            {
                return NotFound();
            }

            UserRoleViewModel viewModel = new UserRoleViewModel()
            {
                Id = role.Id,
                Name = role.Name
            };
            return PartialView(viewModel);
        }

        [HttpPost]
        [Route("Admin/Roles/EditRole")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EditRoles(UserRoleViewModel viewModel)
        {
            IdentityRole role = await _roleManager.FindByIdAsync(viewModel.Id);
            if (role is not null)
            {
                role.Name = viewModel.Name;
                if (await _roleManager.UpdateAsync(role) == IdentityResult.Success)
                {
                    TempData["alert"] =
                        _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The registration operation was successfully carried out");
                }
                else
                {
                    TempData["alert"] =
                        _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Information was not recorded");
                }
            }
            else
            {
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.error, "Error ... ", "Try Again ...");
            }
            return RedirectToAction(nameof(Index));
        }

        #endregion

        #region Delete

        [Route("Admin/Roles/Delete/{roleId}")]
        [HttpGet]
        public async Task<IActionResult> DeleteRole(string roleId)
        {
            if (string.IsNullOrEmpty(roleId))
            {
                return NotFound();
            }

            IdentityRole role = await _roleManager.FindByIdAsync(roleId);

            if (role is null)
            {
                return NotFound();
            }

            UserRoleViewModel viewModel = new UserRoleViewModel()
            {
                Id = role.Id,
                Name = role.Name
            };

            return PartialView(viewModel);
        }

        [Route("Admin/Roles/Delete")]
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteRoles(UserRoleViewModel viewModel)
        {
            IdentityRole role = await _roleManager.FindByIdAsync(viewModel.Id);
            if (role is not null)
            {
                if (await _roleManager.DeleteAsync(role) == IdentityResult.Success)
                {
                    TempData["alert"] =
                        _alertService.ShowAlert(SweetAlertIcon.success, "پیغام موفقیت آمیز", "عملیات با موفقیت انجام شد");
                }
                else
                {
                    TempData["alert"] =
                        _alertService.ShowAlert(SweetAlertIcon.error, "پیغام شکست عملیات", "اطلاعات ثبت نشد");
                }
            }
            else
            {
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.error, "پیغام شکست عملیات", "عملیات با شکست مواجه شد");
            }
            return RedirectToAction(nameof(Index));

        }

        #endregion
    }
}

