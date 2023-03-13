using Homa_Admin.Domain.Models;
using Homa_Admin.Infrastructure.Infrastructures.Interface;
using Homa_Admin.Services;
using Homa_Admin.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Homa_Admin.Presentation.Controllers
{
    [Route("Admin/WorkBrand")]
    [Authorize]

    public class WorkBrandController : Controller
    {
        private readonly IGenericRepository<WorkBrand> _workBrandGenericRepository;
        private readonly IImageUploadService _imageUploadService;
        private readonly IAlertService _alertService;

        public WorkBrandController(IGenericRepository<WorkBrand> workBrandGenericRepository, IImageUploadService imageUploadService, IAlertService alertService)
        {
            _workBrandGenericRepository = workBrandGenericRepository;
            _imageUploadService = imageUploadService;
            _alertService = alertService;
        }

        public async Task<IActionResult> Index()
        {
            return View(await _workBrandGenericRepository.GetAllEntitiesByConditionAsync(e => e.IsHide == false));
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
        public async Task<IActionResult> Create(WorkBrand workBrand, IFormFile ImageName)
        {
            if (ModelState.IsValid)
            {
                if (ImageName is null)
                {
                    TempData["alert"] =
                        _alertService.ShowAlert(SweetAlertIcon.error, "Error ....", "Plase Chose a picture for Brand");
                    return RedirectToAction(nameof(Index));
                }
                else
                {
                    if (_imageUploadService.CheckContentImage(ImageName))
                    {
                        string imagename = _imageUploadService.GenerateImageNameWithFormat(ImageName);
                        string mainPhotoAddress = _imageUploadService.PhotoPath(ImageType.MainPhoto, ImageFolders.Brands, imagename);
                        string thumbnailPhotoAddress = _imageUploadService.PhotoPath(ImageType.ThumbnailPhoto, ImageFolders.Brands, "");
                        await _imageUploadService.CreateMainImageAsync(mainPhotoAddress, ImageName);
                        _imageUploadService.CreateThumbnailImage(mainPhotoAddress, thumbnailPhotoAddress);
                        workBrand.ImageName = imagename;
                    }
                    else
                    {
                        TempData["alert"] =
                            _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again ...");
                        return RedirectToAction(nameof(Index));
                    }
                }

                workBrand.Id = Guid.NewGuid().ToString();
                workBrand.DateCreated = DateTime.Now;
                workBrand.DateModified = DateTime.Now;
                workBrand.CreatedDataBy = "Sajjad";
                workBrand.ModifiedDataBy = "";
                workBrand.IsHide = false;

                await _workBrandGenericRepository.InsertEntityAsync(workBrand);
                await _workBrandGenericRepository.SaveChangeAsync();

                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The registration operation was successfully carried out");
            }
            return RedirectToAction(nameof(Index));
        }

        #endregion

        #region Edit

        [HttpGet]
        [Route("Edit/{id}")]
        public async Task<IActionResult> Edit(string id)
        {
            var model = await _workBrandGenericRepository.GetEntityByIdAsync(id);
            if (model is null)
            {
                TempData["alert"] =
                    _alertService.ShowAlert(SweetAlertIcon.error, "Error ....", "Not Found Any Data");
                return RedirectToAction(nameof(Index));
            }
            return PartialView(model);
        }


        [HttpPost]
        [Route("Edit")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edited(WorkBrand workBrand, IFormFile ImageName)
        {
            if (ImageName is not null)
            {
                if (_imageUploadService.CheckContentImage(ImageName))
                {
                    _imageUploadService.DeletePhoto(ImageType.MainPhoto, ImageFolders.Brands, workBrand.ImageName);
                    _imageUploadService.DeletePhoto(ImageType.ThumbnailPhoto, ImageFolders.Brands, workBrand.ImageName);
                    string imagename = _imageUploadService.GenerateImageNameWithFormat(ImageName);
                    string mainPhotoAddress = _imageUploadService.PhotoPath(ImageType.MainPhoto, ImageFolders.Brands, imagename);
                    string thumbnailPhotoAddress = _imageUploadService.PhotoPath(ImageType.ThumbnailPhoto, ImageFolders.Brands, "");
                    await _imageUploadService.CreateMainImageAsync(mainPhotoAddress, ImageName);
                    _imageUploadService.CreateThumbnailImage(mainPhotoAddress, thumbnailPhotoAddress);
                    workBrand.ImageName = imagename;
                }
                else
                {
                    TempData["alert"] =
                        _alertService.ShowAlert(SweetAlertIcon.error, "Error ....", "Plase Chose a Picutre ...");
                    return RedirectToAction(nameof(Index));
                }
            }

            workBrand.DateModified = DateTime.Now;
            workBrand.ModifiedDataBy = "";

            _workBrandGenericRepository.UpdateEntity(workBrand);
            await _workBrandGenericRepository.SaveChangeAsync();
            TempData["alert"] =
                _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The Editation operation was successfully carried out");

            return RedirectToAction(nameof(Index));
        }



        #endregion

        #region Delete

        [HttpGet]
        [Route("Delete/{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            var model = await _workBrandGenericRepository.GetEntityByIdAsync(id);
            if (model is null)
            {
                return NotFound();
            }

            return PartialView(model);
        }


        [HttpPost]
        [Route("DeleteConfirmed")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(WorkBrand workBrand)
        {
            workBrand.IsHide = true;
            workBrand.DateOfHiding = DateTime.Now;
            workBrand.ModifiedDataBy = "";

            _workBrandGenericRepository.UpdateEntity(workBrand);
            await _workBrandGenericRepository.SaveChangeAsync();
            return RedirectToAction(nameof(Index));
        }

        #endregion

    }
}
