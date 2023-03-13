function showPostMen() {

    let myList = document.getElementById("acceptList");

    if(myList.style.display == "flex") {
        
        myList.style.display="none";
    }
    else {
        myList.style.display="flex";
    }

}



function myFunc() {
    let myRadio = document.querySelectorAll("#myRadio");
    let expDateType = document.querySelector("#expDateType");
    let expDateSelect = document.querySelector("#expDateSelect");

        if(myRadio[1].checked){
            expDateType.disabled = true;
            expDateType.value = "";
            expDateSelect.disabled =false;
            $(".select2-selection--single").removeClass("test");
            
        }

        else{
            $("#expDateSelect").val("0").trigger("change");
            expDateSelect.disabled = true;
            $('[aria-labelledby="select2-expDateSelect-container"]').toggleClass("test");
            expDateType.disabled = false;
            
            
        }
}



