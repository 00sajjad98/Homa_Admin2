using Homa_Admin.Domain.Models;
using Homa_Admin.Infrastructure.Infrastructures.Interface;
using Homa_Admin.Services;
using Homa_Admin.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Homa_Admin.Presentation.Controllers
{
    [Route("Admin/WorkByItem")]
    [Authorize]
    public class WorkByItemController : Controller
    {
        private readonly IGenericRepository<WorkByItem> _workByItemGenericRepository;
        private readonly IAlertService _alertService;

        public WorkByItemController(IGenericRepository<WorkByItem> workByItemGenericRepository, IAlertService alertService)
        {
            _workByItemGenericRepository = workByItemGenericRepository;
            _alertService = alertService;
        }

        public async Task<IActionResult> Index()
        {
            return View(await _workByItemGenericRepository.GetAllEntitiesByConditionAsync(e => e.IsHide == false));
        }

        #region Create

        [HttpGet]
        [Route("Create")]
        public IActionResult Create()
        {
            return PartialView();
        }

        [HttpPost]
        [Route("Create")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(WorkByItem workByItem)
        {
            if (!string.IsNullOrEmpty(workByItem.ItemName) && !string.IsNullOrEmpty(workByItem.Description))
            {
                workByItem.Id = Guid.NewGuid().ToString();
                workByItem.DateCreated = DateTime.Now;
                workByItem.DateModified = DateTime.Now;
                workByItem.IsHide = false;
                workByItem.CreatedDataBy = "sajjad";
                workByItem.ModifiedDataBy = "NotModified";

                await _workByItemGenericRepository.InsertEntityAsync(workByItem);
                await _workByItemGenericRepository.SaveChangeAsync();

                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The registration operation was successfully carried out");
            }
            else
            {
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again ...");
            }
            return RedirectToAction(nameof(Index));
        }

        #endregion

        #region Edit

        [HttpGet]
        [Route("Edit/{id}")]
        public async Task<IActionResult> Edit(string id)
        {
            WorkByItem workByItem = await _workByItemGenericRepository.GetEntityByConditionAsync(e => e.IsHide == false && e.Id == id);
            if (workByItem == null)
            {
                return NotFound();
            }

            return PartialView(workByItem);
        }

        [HttpPost]
        [Route("EditWorkByItem")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EditWorkByItem(WorkByItem workByItem)
        {
            if (ModelState.IsValid)
            {
                workByItem.DateModified = DateTime.Now;
                workByItem.ModifiedDataBy = "";

                _workByItemGenericRepository.UpdateEntity(workByItem);
                await _workByItemGenericRepository.SaveChangeAsync();

                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The editation operation was successfully carried out");
            }
            else
            {
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again ...");
            }
            return RedirectToAction(nameof(Index));
        }


        #endregion

        #region Delete

        [HttpGet]
        [Route("Delete/{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            var model = await _workByItemGenericRepository.GetEntityByIdAsync(id);
            if (model is null)
            {
                return NotFound();
            }

            return PartialView(model);
        }


        [HttpPost]
        [Route("DeleteWorkByItem")]
        [ValidateAntiForgeryToken]

        public async Task<IActionResult> DeleteWorkByItem(WorkByItem workByItem)
        {
            workByItem.IsHide = true;
            workByItem.DateOfHiding = DateTime.Now;
            workByItem.ModifiedDataBy = "";

            _workByItemGenericRepository.UpdateEntity(workByItem);
            await _workByItemGenericRepository.SaveChangeAsync();

            TempData["alert"] =
                _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The deleting operation was successfully carried out");
            return RedirectToAction(nameof(Index));
        }


        #endregion
    }
}
