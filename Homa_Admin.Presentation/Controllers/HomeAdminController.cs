using Homa_Admin.Domain.Models;
using Homa_Admin.Infrastructure.Infrastructures.Interface;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Homa_Admin.Presentation.Controllers
{
    [Route("Admin/HomeAdmin")]
    [Authorize]
    public class HomeAdminController : Controller
    {
        private readonly IGenericRepository<IndexModel> _indexRepository;

        public HomeAdminController(IGenericRepository<IndexModel> indexRepository)
        {
            _indexRepository = indexRepository;
        }


        public async Task<IActionResult> Index()
        {
            return View(await _indexRepository.GetAllEntitiesAsync());
        }

        [HttpGet]
        [Route("Edit")]
        public async Task<IActionResult> Edit(string id)
        {
            var model = await _indexRepository.GetEntityByConditionAsync(e => e.Id == id);
            return PartialView(model);
        }

        [HttpPost]
        [Route("Edit")]

        public async Task<IActionResult> Edit(IndexModel model)
        {
            model.ModifiedDataBy = "";
            model.DateModified=DateTime.Now;

            _indexRepository.UpdateEntity(model);
            await _indexRepository.SaveChangeAsync();

            return RedirectToAction(nameof(Index));
        }
    }
}
