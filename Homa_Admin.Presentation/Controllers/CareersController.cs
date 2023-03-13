using Homa_Admin.Domain.Models;
using Homa_Admin.Infrastructure.Infrastructures.Interface;
using Homa_Admin.Services;
using Homa_Admin.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Homa_Admin.Presentation.Controllers
{
    [Route("Admin/Careers")]
    [Authorize]

    public class CareersController : Controller
    {
        private readonly IGenericRepository<Careers> _careersGenericRepository;
        private readonly IAlertService _alertService;

        public CareersController(IGenericRepository<Careers> careersGenericRepository, IAlertService alertService)
        {
            _careersGenericRepository = careersGenericRepository;
            _alertService = alertService;
        }

        #region Index

        public async Task<IActionResult> Index()
        {
            return View(await _careersGenericRepository.GetEntityByConditionAsync(null));
        }

        #endregion

        #region Edit

        [HttpGet]
        [Route("Edit")]
        public async Task<IActionResult> Edit()
        {
            Careers careers = await _careersGenericRepository.GetEntityByConditionAsync(null);
            return PartialView(careers);
        }


        [HttpPost]
        [Route("Edit")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(Careers careers)
        {
            if (!string.IsNullOrEmpty(careers.CareersTitle))
            {
                careers.DateModified = DateTime.Now;
                careers.ModifiedDataBy = "";

                _careersGenericRepository.UpdateEntity(careers);
                await _careersGenericRepository.SaveChangeAsync();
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
