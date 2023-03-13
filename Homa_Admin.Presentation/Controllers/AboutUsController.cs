using Homa_Admin.Domain.Models;
using Homa_Admin.Infrastructure.Infrastructures.Interface;
using Homa_Admin.Services;
using Homa_Admin.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Homa_Admin.Presentation.Controllers
{
    [Route("Admin/AboutUs")]
    [Authorize]
    public class AboutUsController : Controller
    {
        private readonly IGenericRepository<AboutUs> _aboutUsGenericRepository;
        private readonly IAlertService _alertService;

        public AboutUsController(IGenericRepository<AboutUs> aboutUsGenericRepository, IAlertService alertService)
        {
            _aboutUsGenericRepository = aboutUsGenericRepository;
            _alertService = alertService;
        }

        #region Index Method

        public async Task<IActionResult> Index()
        {
            return View(_aboutUsGenericRepository.GetAllEntitiesAsync().Result.First());
        }

        #endregion

        #region Eidt Method

        [HttpGet]
        [Route("Edit")]
        public IActionResult Edit()
        {
            AboutUs aboutus = _aboutUsGenericRepository.GetAllEntitiesAsync().Result.First();
            return PartialView(aboutus);
        }

        [HttpPost]
        [Route("Edit")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(AboutUs aboutUs)
        {
            if (!string.IsNullOrEmpty(aboutUs.FirstParagraph) && !string.IsNullOrEmpty(aboutUs.SecondParagraph))
            {
                aboutUs.DateModified = DateTime.Now;
                aboutUs.ModifiedDataBy = "";
                _aboutUsGenericRepository.UpdateEntity(aboutUs);
                await _aboutUsGenericRepository.SaveChangeAsync();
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