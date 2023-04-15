using Homa_Admin.Domain.Models;
using Homa_Admin.Infrastructure.Infrastructures.Interface;
using Microsoft.AspNetCore.Mvc;

namespace Homa_Admin.Presentation.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;
        private readonly IGenericRepository<AboutUs> _aboutUsRepository;
        private readonly IGenericRepository<Branding> _brandingRepository;
        private readonly IGenericRepository<Careers> _careersRepository;
        private readonly IGenericRepository<CareersTab> _careersTabRepository;
        private readonly IGenericRepository<CareersFirstTabContent> _careersFirstTabContentRepository;
        private readonly IGenericRepository<WorkBrand> _workBrandRepository;
        private readonly IGenericRepository<WorkByItem> _workBrandByItemRepository;
        private readonly IGenericRepository<WorkBrandContent> _workBrandContentRepository;
        private readonly IGenericRepository<BrandingPhase> _brandingPhaseRepository;
        private readonly IGenericRepository<IndexModel> _indexModelRepository;

        public HomeController(ILogger<HomeController> logger, IGenericRepository<AboutUs> aboutUsRepository, IGenericRepository<Branding> brandingRepository, IGenericRepository<Careers> careersRepository, IGenericRepository<CareersTab> careersTabRepository, IGenericRepository<CareersFirstTabContent> careersFirstTabContentRepository, IGenericRepository<WorkBrand> workBrandRepository, IGenericRepository<WorkByItem> workBrandByItemRepository, IGenericRepository<WorkBrandContent> workBrandContentRepository, IGenericRepository<BrandingPhase> brandingPhaseRepository, IGenericRepository<IndexModel> indexModelRepository)
        {
            _logger = logger;
            _aboutUsRepository = aboutUsRepository;
            _brandingRepository = brandingRepository;
            _careersRepository = careersRepository;
            _careersTabRepository = careersTabRepository;
            _careersFirstTabContentRepository = careersFirstTabContentRepository;
            _workBrandRepository = workBrandRepository;
            _workBrandByItemRepository = workBrandByItemRepository;
            _workBrandContentRepository = workBrandContentRepository;
            _brandingPhaseRepository = brandingPhaseRepository;
            _indexModelRepository = indexModelRepository;
        }



        public async Task<IActionResult> Index()
        {
            var models = await _indexModelRepository.GetAllEntitiesByConditionAsync(e=>e.IsHide==false);
            return View(models);
        }

        #region About Us

        [Route("AboutUs")]
        public async Task<IActionResult> AboutUsPage()
        {
            var aboutUsContent = await _aboutUsRepository.GetAllEntitiesAsync();
            return View(aboutUsContent.First());
        }

        #endregion

        #region Branding

        [Route("Branding")]

        public async Task<IActionResult> BrandingPage()
        {
            var branding = await _brandingRepository.GetAllEntitiesAsync();
            List<BrandingPhase> phase = await _brandingPhaseRepository.GetAllEntitiesAsync();
            TempData["brandingPhase"] = phase.ToArray();
            return View(branding.First());
        }

        #endregion

        #region ContactUs

        [Route("ContactUs")]
        public IActionResult ContactUs()
        {
            return View();
        }


        #endregion

        #region Careers

        [Route("Careers")]
        public async Task<IActionResult> CareersPage()
        {
            var careers = await _careersRepository.GetAllEntitiesAsync();
            TempData["careersTabs"] = await _careersTabRepository.GetAllEntitiesAsync();
            TempData["careersFirstTabContent"] = _careersFirstTabContentRepository.GetAllEntities().First();
            return View(careers.First());
        }

        #endregion

        #region Work

        [Route("Work")]
        public async Task<IActionResult> Work(string By = "Brands")
        {
            TempData["By"] = By;
            TempData["WorkByItem"] = await _workBrandByItemRepository.GetAllEntitiesAsync();
            return View(await _workBrandRepository.GetAllEntitiesAsync());
        }

        [Route("Wrok/{id}")]
        public async Task<IActionResult> WorkBrandContent(string id)
        {
            var model = await _workBrandRepository.GetEntityByIdAsync(id);
            TempData["workBrandContent"] = await _workBrandContentRepository.GetAllEntitiesByConditionAsync(e => e.WorkBrandId == model.Id);
            return View(model);
        }
        #endregion
    }
}