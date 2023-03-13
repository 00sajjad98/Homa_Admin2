namespace Homa_Admin.Services.Interfaces
{
    public interface IAlertService
    {
        object ShowAlert(SweetAlertIcon sweetAlertIcon, string title, string text);

    }
}
