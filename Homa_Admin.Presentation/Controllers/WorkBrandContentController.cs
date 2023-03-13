using Homa_Admin.Domain.Models;
using Homa_Admin.Infrastructure.Infrastructures.Interface;
using Homa_Admin.Services;
using Homa_Admin.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Homa_Admin.Presentation.Controllers
{
    [Route("Admin/WorkBrandContent")]
    [Authorize]

    public class WorkBrandContentController : Controller
    {
        private readonly IGenericRepository<WorkBrandContent> _workBrandContentGenericRepository;
        private readonly IGenericRepository<WorkBrand> _workBrandGenericRepository;
        private readonly IImageUploadService _imageUploadService;
        private readonly IAlertService _alertService;

        public WorkBrandContentController(IGenericRepository<WorkBrandContent> workBrandContentGenericRepository, IGenericRepository<WorkBrand> workBrandGenericRepository, IAlertService alertService, IImageUploadService imageUploadService)
        {
            _workBrandContentGenericRepository = workBrandContentGenericRepository;
            _workBrandGenericRepository = workBrandGenericRepository;
            _alertService = alertService;
            _imageUploadService = imageUploadService;
        }


        public async Task<IActionResult> Index(string id)
        {
            TempData["id"] = id;
            return View(await _workBrandContentGenericRepository.GetAllEntitiesByConditionAsync(e => e.IsHide == false && e.WorkBrandId == id, null, f => f.WorkBrand));
        }



        [HttpGet]
        [Route("Create/{id}")]
        public IActionResult Create(string id)
        {
            return PartialView(new WorkBrandContent
            {
                WorkBrandId = id
            });
        }


        [HttpPost]
        [Route("Create")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Created(WorkBrandContent content, IFormFile FirstImageName, IFormFile SecondImageName)
        {
            if (string.IsNullOrEmpty(content.FirstDescription) && string.IsNullOrEmpty(content.FirstVideoUrl) && FirstImageName is null)
            {
                TempData["alert"] =
                _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again ...");
                return RedirectToAction(nameof(Index));
            }

            if (string.IsNullOrEmpty(content.SecondDescription) && string.IsNullOrEmpty(content.SecondVideoUrl) && SecondImageName is null)
            {
                TempData["alert"] =
                _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again ...");
                return RedirectToAction(nameof(Index));
            }

            if (FirstImageName is not null)
            {
                if (_imageUploadService.CheckContentImage(FirstImageName))
                {
                    string imagename = _imageUploadService.GenerateImageNameWithFormat(FirstImageName);
                    string mainPhotoAddress = _imageUploadService.PhotoPath(ImageType.MainPhoto, ImageFolders.WorkBrandContent, imagename);
                    string thumbnailPhotoAddress = _imageUploadService.PhotoPath(ImageType.ThumbnailPhoto, ImageFolders.WorkBrandContent, "");
                    await _imageUploadService.CreateMainImageAsync(mainPhotoAddress, FirstImageName);
                    _imageUploadService.CreateThumbnailImage(mainPhotoAddress, thumbnailPhotoAddress);
                    content.FirstImageName = imagename;
                }
                else
                {
                    TempData["alert"] =
                _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again ...");
                    return RedirectToAction(nameof(Index));
                }
            }

            if (SecondImageName is not null)
            {
                if (_imageUploadService.CheckContentImage(SecondImageName))
                {
                    string imagename = _imageUploadService.GenerateImageNameWithFormat(SecondImageName);
                    string mainPhotoAddress = _imageUploadService.PhotoPath(ImageType.MainPhoto, ImageFolders.WorkBrandContent, imagename);
                    string thumbnailPhotoAddress = _imageUploadService.PhotoPath(ImageType.ThumbnailPhoto, ImageFolders.WorkBrandContent, "");
                    await _imageUploadService.CreateMainImageAsync(mainPhotoAddress, SecondImageName);
                    _imageUploadService.CreateThumbnailImage(mainPhotoAddress, thumbnailPhotoAddress);
                    content.SecondImageName = imagename;
                }
                else
                {
                    TempData["alert"] =
                _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again ...");
                    return RedirectToAction(nameof(Index));
                }
            }

            if (!string.IsNullOrEmpty(content.FirstVideoUrl))
            {
                if (!Uri.IsWellFormedUriString(content.FirstVideoUrl, UriKind.Absolute))
                {
                    TempData["alert"] =
                                    _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again ...");
                    return RedirectToAction(nameof(Index));
                }
            }

            if (!string.IsNullOrEmpty(content.SecondVideoUrl))
            {
                if (!Uri.IsWellFormedUriString(content.SecondVideoUrl, UriKind.Absolute))
                {
                    TempData["alert"] =
                                    _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again ...");
                    return RedirectToAction(nameof(Index));
                }
            }


            content.Id = Guid.NewGuid().ToString();
            content.DateCreated = DateTime.Now;
            content.DateModified = DateTime.Now;
            content.CreatedDataBy = "Sajjad";
            content.ModifiedDataBy = "";
            content.IsHide = false;

            await _workBrandContentGenericRepository.InsertEntityAsync(content);
            await _workBrandContentGenericRepository.SaveChangeAsync();


            TempData["alert"] =
                _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The registration operation was successfully carried out");
            return RedirectToAction(nameof(Index), routeValues: content.WorkBrandId);
        }


        [HttpGet]
        [Route("Edit/{id}")]
        public async Task<IActionResult> Edit(string id)
        {
            WorkBrandContent workBrandContent = await _workBrandContentGenericRepository.GetEntityByIdAsync(id);
            return PartialView(workBrandContent);
        }

        [HttpPost]
        [Route("Edit")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edited(WorkBrandContent workBrandContent, IFormFile FirstImageName, IFormFile SecondImageName)
        {
            if (string.IsNullOrEmpty(workBrandContent.FirstDescription) && string.IsNullOrEmpty(workBrandContent.FirstVideoUrl) && string.IsNullOrEmpty(workBrandContent.FirstImageName))
            {
                TempData["alert"] =
                _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again ...");
                return RedirectToAction(nameof(Index));
            }
            if (string.IsNullOrEmpty(workBrandContent.SecondDescription) && string.IsNullOrEmpty(workBrandContent.SecondVideoUrl) && string.IsNullOrEmpty(workBrandContent.SecondImageName))
            {
                TempData["alert"] =
                _alertService.ShowAlert(SweetAlertIcon.error, "Error ...", "Please Try Again ...");
                return RedirectToAction(nameof(Index));
            }
            if (FirstImageName is not null)
            {
                if (_imageUploadService.CheckContentImage(FirstImageName))
                {
                    _imageUploadService.DeletePhoto(ImageType.MainPhoto, ImageFolders.WorkBrandContent, workBrandContent.FirstImageName);
                    _imageUploadService.DeletePhoto(ImageType.ThumbnailPhoto, ImageFolders.WorkBrandContent, workBrandContent.FirstImageName);
                    string imagename = _imageUploadService.GenerateImageNameWithFormat(FirstImageName);
                    string mainPhotoAddress = _imageUploadService.PhotoPath(ImageType.MainPhoto, ImageFolders.WorkBrandContent, imagename);
                    string thumbnailPhotoAddress = _imageUploadService.PhotoPath(ImageType.ThumbnailPhoto, ImageFolders.WorkBrandContent, "");
                    await _imageUploadService.CreateMainImageAsync(mainPhotoAddress, FirstImageName);
                    _imageUploadService.CreateThumbnailImage(mainPhotoAddress, thumbnailPhotoAddress);
                    workBrandContent.FirstImageName = imagename;
                }
                else
                {
                    TempData["alert"] =
                        _alertService.ShowAlert(SweetAlertIcon.error, "Error ....", "Plase Chose a Picutre ...");
                    return RedirectToAction(nameof(Index));
                }
            }
            if (SecondImageName is not null)
            {
                if (_imageUploadService.CheckContentImage(SecondImageName))
                {
                    _imageUploadService.DeletePhoto(ImageType.MainPhoto, ImageFolders.WorkBrandContent, workBrandContent.SecondImageName);
                    _imageUploadService.DeletePhoto(ImageType.ThumbnailPhoto, ImageFolders.WorkBrandContent, workBrandContent.SecondImageName);
                    string imagename = _imageUploadService.GenerateImageNameWithFormat(SecondImageName);
                    string mainPhotoAddress = _imageUploadService.PhotoPath(ImageType.MainPhoto, ImageFolders.WorkBrandContent, imagename);
                    string thumbnailPhotoAddress = _imageUploadService.PhotoPath(ImageType.ThumbnailPhoto, ImageFolders.WorkBrandContent, "");
                    await _imageUploadService.CreateMainImageAsync(mainPhotoAddress, SecondImageName);
                    _imageUploadService.CreateThumbnailImage(mainPhotoAddress, thumbnailPhotoAddress);
                    workBrandContent.SecondImageName = imagename;
                }
                else
                {
                    TempData["alert"] =
                        _alertService.ShowAlert(SweetAlertIcon.error, "Error ....", "Plase Chose a Picutre ...");
                    return RedirectToAction(nameof(Index));
                }
            }
            workBrandContent.DateModified = DateTime.Now;
            workBrandContent.ModifiedDataBy = "";

            _workBrandContentGenericRepository.UpdateEntity(workBrandContent);
            await _workBrandContentGenericRepository.SaveChangeAsync();
            TempData["alert"] =
                _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The editation operation was successfully carried out");
            return Redirect($"/WorkBrandContent?id={workBrandContent.WorkBrandId}");

        }

        [HttpGet]
        [Route("Delete/{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            WorkBrandContent workBrand = await _workBrandContentGenericRepository.GetEntityByIdAsync(id);
            return PartialView(workBrand);
        }

        [HttpPost]
        [Route("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> ConfirmDelete(WorkBrandContent workBrandContent)
        {
            workBrandContent.ModifiedDataBy = "";
            workBrandContent.DateOfHiding = DateTime.Now;
            workBrandContent.IsHide = true;

            _workBrandContentGenericRepository.UpdateEntity(workBrandContent);
            await _workBrandContentGenericRepository.SaveChangeAsync();
            TempData["alert"] = _alertService.ShowAlert(SweetAlertIcon.success, "Success", "The deleting operation was successfully carried out");
            return RedirectToAction(nameof(Index), routeValues: workBrandContent.WorkBrandId);
        }
    }
}
