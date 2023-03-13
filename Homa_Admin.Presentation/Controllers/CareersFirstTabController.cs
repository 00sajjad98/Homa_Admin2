using Homa_Admin.Domain.Models;
using Homa_Admin.Infrastructure.Infrastructures.Interface;
using Homa_Admin.Services;
using Homa_Admin.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Homa_Admin.Presentation.Controllers
{
    [Route("Admin/Careers/Tabs/CareersFirstTab")]
    [Authorize]

    public class CareersFirstTabController : Controller
    {
        private readonly IGenericRepository<CareersFirstTabContent> _careersFirstTabContentGenericRepository;
        private readonly IAlertService _alertService;

        public CareersFirstTabController(IGenericRepository<CareersFirstTabContent> careersFirstTabContentGenericRepository, IAlertService alertService)
        {
            _careersFirstTabContentGenericRepository = careersFirstTabContentGenericRepository;
            _alertService = alertService;
        }


        #region Index

        public async Task<IActionResult> Index()
        {
            CareersFirstTabContent tb = new CareersFirstTabContent
            {
                Id = Guid.NewGuid().ToString(),
                DateCreated = DateTime.Now,
            };
            return View(await _careersFirstTabContentGenericRepository.GetEntityByConditionAsync(null));
        }

        #endregion

        #region Edit

        [HttpGet]
        [Route("Edit")]
        public async Task<IActionResult> Edit()
        {
            CareersFirstTabContent content = await _careersFirstTabContentGenericRepository.GetEntityByConditionAsync(null);
            return PartialView(content);
        }


        [HttpPost]
        [Route("Edit")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(CareersFirstTabContent careersFirstTabContent)
        {
            if (ModelState.IsValid)
            {
                careersFirstTabContent.DateModified = DateTime.Now;
                careersFirstTabContent.ModifiedDataBy = "";
                _careersFirstTabContentGenericRepository.UpdateEntity(careersFirstTabContent);
                await _careersFirstTabContentGenericRepository.SaveChangeAsync();
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The editation operation was successfully carried out");
            }
            else
            {
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.error, "Error ....", "Plase Try Again");
            }
            return RedirectToAction("Index");
        }

        #endregion

    }
}
