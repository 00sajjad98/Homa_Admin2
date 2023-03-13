using Homa_Admin.Domain.Models;
using Homa_Admin.Infrastructure.Infrastructures.Interface;
using Homa_Admin.Services;
using Homa_Admin.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Homa_Admin.Presentation.Controllers
{
    [Route("Admin/Branding")]
    [Authorize]

    public class BrandingController : Controller
    {
        private readonly IGenericRepository<Branding> _brandingGenericReopsitory;
        private readonly IAlertService _alertService;

        public BrandingController(IGenericRepository<Branding> brandingGenericReopsitory, IAlertService alertService)
        {
            _brandingGenericReopsitory = brandingGenericReopsitory;
            _alertService = alertService;
        }

        #region Index

        public async Task<IActionResult> Index()
        {
            return View(await _brandingGenericReopsitory.GetEntityByConditionAsync(null));
        }

        #endregion

        #region Edit

        [HttpGet]
        [Route("Edit")]
        public async Task<IActionResult> Edit()
        {
            List<Branding> branding = await _brandingGenericReopsitory.GetAllEntitiesAsync();
            return PartialView(branding.First());
        }


        [HttpPost]
        [Route("Edit")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(Branding branding)
        {
            if (!string.IsNullOrEmpty(branding.BrandingTitle))
            {
                branding.DateModified = DateTime.Now;
                branding.ModifiedDataBy = "";
                _brandingGenericReopsitory.UpdateEntity(branding);
                await _brandingGenericReopsitory.SaveChangeAsync();
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The editation operation was successfully carried out");
            }
            else
            {
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again");
            }
            return RedirectToAction("Index");
        }

        #endregion

    }
}
