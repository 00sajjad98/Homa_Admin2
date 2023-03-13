


var homaShadowImage = new Array();
var totalShadowImageCount = 586;
var currentShadowIndex = 0;

var Index = parseInt(window.scrollY / 10);


for (var ii = 1; ii < totalShadowImageCount; ii++) {
    var imgShadow = new Image();
    var slugShadow = `bg_(${ii})`;
    imgShadow.src = "/client/imgs/bird-shadow-test/" + slugShadow + ".svg";
    homaShadowImage.push(imgShadow);
  }

  var previousShadowIndexNum = parseInt(((window.scrollY)/10).toString()-367);



  window.addEventListener("scroll" , ()=> {
    Index = parseInt((window.scrollY / 10).toString());
    var currnetShadowIndexNum = parseInt(((window.scrollY)/10).toString()-367);
    var  shadowCanvas = document.getElementById("bird-shadow-canvas");
    var shadowCanvasContext = shadowCanvas.getContext("2d");

    if (Index > 360) {
        shadowCanvas.classList.add("show")
    }
    else {
        shadowCanvas.classList.remove("show")
    }
    
    // if (Index > 959) {

    //     shadowCanvas.classList.remove("show")
    // }




    currentShadowIndex = currnetShadowIndexNum;



    previousShadowIndexNum = currnetShadowIndexNum;

    if (currentShadowIndex < 0) {
        currentShadowIndex = 0;
    }

    if (currentShadowIndex >= 586) {
        currentShadowIndex = 586;
    }


    var setShadowImage = function (newIndex) {
        shadowCanvasContext.fillStyle = 'transparent';
        // shadowCanvasContext.globalAlpha = 0.2;
        shadowCanvasContext.fillRect(0,0,shadowCanvas.width , shadowCanvas.height);
        shadowCanvasContext.drawImage(homaShadowImage[newIndex] , 0 , 0 ,4975,4409);

    }

    homaShadowImage[0].onload = function () {
        shadowCanvasContext.fillRect(0,0,shadowCanvas.width , shadowCanvas.height);
        shadowCanvasContext.drawImage(homaShadowImage[currentShadowIndex] , 0 , 0 ,4975,4409);
    }




    setShadowImage(currentShadowIndex);
    



    


  })
