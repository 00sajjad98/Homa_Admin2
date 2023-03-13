using Homa_Admin.Services.Interfaces;
using Newtonsoft.Json;

namespace Homa_Admin.Services.Impelementation
{
    public class AlertService : IAlertService
    {
        public object ShowAlert(SweetAlertIcon sweetAlertIcon, string title, string text)
        {
            object alertContent = new
            {
                text = text,
                title = title,
                sweetAlertIcon = sweetAlertIcon.ToString()
            };
            return JsonConvert.SerializeObject(alertContent);
        }
    }
}
