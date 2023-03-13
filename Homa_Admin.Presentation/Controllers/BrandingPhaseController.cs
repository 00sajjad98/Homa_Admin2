using Homa_Admin.Domain.Models;
using Homa_Admin.Infrastructure.Infrastructures.Interface;
using Homa_Admin.Services;
using Homa_Admin.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Homa_Admin.Presentation.Controllers
{
    [Route("Admin/Branding/BrandingPhase")]
    [Authorize]

    public class BrandingPhaseController : Controller
    {
        private readonly IGenericRepository<BrandingPhase> _BrandingPhaserepository;
        private readonly IAlertService _alertService;

        public BrandingPhaseController(IGenericRepository<BrandingPhase> brandingPhaserepository, IAlertService alertService)
        {
            _BrandingPhaserepository = brandingPhaserepository;
            _alertService = alertService;
        }


        #region IndexMethod

        public async Task<IActionResult> Index()
        {
            BrandingPhase phase = new BrandingPhase() { Id = Guid.NewGuid().ToString(), DateCreated = DateTime.Now };
            return View(await _BrandingPhaserepository.GetAllEntitiesByConditionAsync(e => e.IsHide == false));
        }

        #endregion

        #region EditMethod

        [HttpGet]
        [Route("Edit/{id}")]
        public async Task<IActionResult> Edit(string id)
         {
            BrandingPhase brandingPhase = await _BrandingPhaserepository.GetEntityByConditionAsync(e=>e.Id==id);
            return PartialView(brandingPhase);
        }

        [HttpPost]
        [Route("EditBrandingPhase")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EditBrandingPhase(BrandingPhase brandingPhase)
        {
            if (ModelState.IsValid)
            {
                brandingPhase.ModifiedDataBy = "";
                brandingPhase.DateModified = DateTime.Now;
                _BrandingPhaserepository.UpdateEntity(brandingPhase);
                await _BrandingPhaserepository.SaveChangeAsync();
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The editation operation was successfully carried out");
            }
            else
            {
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.error, "Error ....", "Plase Try Again");
            }

            return RedirectToAction(nameof(Index));
        }

        #endregion
    }
}
