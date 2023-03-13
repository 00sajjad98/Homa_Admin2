using Homa_Admin.Domain.Models;
using Homa_Admin.Infrastructure.Infrastructures.Interface;
using Homa_Admin.Services;
using Homa_Admin.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Homa_Admin.Presentation.Controllers
{
    [Route("Admin/Careers/Tabs")]
    [Authorize]

    public class CareersTabController : Controller
    {
        private readonly IGenericRepository<CareersTab> _careersTabGenericRepository;
        private readonly IAlertService _alertService;

        public CareersTabController(IGenericRepository<CareersTab> careersTabGenericRepository, IAlertService alertService)
        {
            _careersTabGenericRepository = careersTabGenericRepository;
            _alertService = alertService;
        }

        #region Index

        public async Task<IActionResult> Index()
        {
            return View(await _careersTabGenericRepository.GetAllEntitiesByConditionAsync(e => e.IsHide == false));
        }

        #endregion

        #region Craete

        [Route("Create")]
        public IActionResult Create()
        {
            return PartialView();
        }

        [HttpPost]
        [Route("Create")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(CareersTab careersTab)
        {
            if (string.IsNullOrEmpty(careersTab.TabTitle))
            {
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.error, "Error ....", "Plase Try Again");
                return RedirectToAction(nameof(Index));
            }
            careersTab.Id = Guid.NewGuid().ToString();
            careersTab.DateCreated = DateTime.Now;
            careersTab.CreatedDataBy = "Sajjad";
            careersTab.ModifiedDataBy = "NotModified";
            careersTab.DateModified = DateTime.Now;
            await _careersTabGenericRepository.InsertEntityAsync(careersTab);
            await _careersTabGenericRepository.SaveChangeAsync();

            TempData["alert"] =
                _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The editation operation was successfully carried out");
            return RedirectToAction("Index");
        }

        #endregion

        #region Edit

        [HttpGet]
        [Route("Edit/{id}")]
        public async Task<IActionResult> Edit(string id)
        {
            CareersTab careers = await _careersTabGenericRepository.GetEntityByIdAsync(id);
            if (careers is null)
            {
                return NotFound();
            }

            return PartialView(careers);
        }

        [HttpPost]
        [Route("EditCareersTab")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EditCareersTab(CareersTab careersTab)
        {
            if (!string.IsNullOrEmpty(careersTab.TabTitle))
            {
                careersTab.ModifiedDataBy = "";
                careersTab.DateModified = DateTime.Now;
                _careersTabGenericRepository.UpdateEntity(careersTab);
                await _careersTabGenericRepository.SaveChangeAsync();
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

        #region Delete

        [HttpGet]
        [Route("Delete/{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            CareersTab tab = await _careersTabGenericRepository.GetEntityByIdAsync(id);
            if (tab is null)
            {
                return NotFound();
            }

            return PartialView(tab);
        }


        [HttpPost]
        [Route("DeleteConfirmed")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(CareersTab careersTab)
        {
            careersTab.IsHide = true;
            careersTab.DateOfHiding = DateTime.Now;
            careersTab.ModifiedDataBy = "";

            _careersTabGenericRepository.UpdateEntity(careersTab);
            await _careersTabGenericRepository.SaveChangeAsync();
            TempData["alert"] =
                _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The deleting operation was successfully carried out");
            return RedirectToAction(nameof(Index));
        }
        #endregion
    }
}
