





  var firstSecImage = new Array();
  var totalFirstImageCount = 940;
  var currentFirstSecIndex = 0;
  var firstSecCanvas = document.getElementById("merged-city-bird");
  var firstSecCanvasContext = firstSecCanvas.getContext("2d");
  var Index = parseInt(window.scrollY / 10);

  for (var i = 1; i < totalFirstImageCount; i++) {

    var imgFirstSec = new Image();
    var slugFirstSec = `svg_(${i})`;
    imgFirstSec.src = "/client/imgs/new-blend/" + slugFirstSec + ".svg";
    firstSecImage.push(imgFirstSec);

  }
  



  var previousFirstSecIndexNum = parseInt(((window.scrollY)/10).toString()-20);


  window.addEventListener("scroll" , ()=> {
    Index = parseInt((window.scrollY / 10).toString());
    var currnetFirstSecIndexNum = parseInt(((window.scrollY)/10).toString()-20);
    var  firstSecCanvas = document.getElementById("merged-city-bird");
    var firstSecCanvasContext = firstSecCanvas.getContext("2d");


    const dpr = window.devicePixelRatio;
     const rect = firstSecCanvas.getBoundingClientRect();

     // Set the "actual" size of the canvas
     firstSecCanvas.width = rect.width * dpr;
     firstSecCanvas.height = rect.height * dpr;

     // Scale the context to ensure correct drawing operations
    //  firstSecCanvasContext.scale(dpr, dpr);

     // Set the "drawn" size of the canvas
     firstSecCanvas.style.width = `${rect.width}px`;
     firstSecCanvas.style.height = `${rect.height}px`;



    if (Index <= 20) {
        firstSecCanvas.classList.remove("show")
    }

    if (Index > 20) {
        firstSecCanvas.classList.add("show")
    }

    else {
        firstSecCanvas.classList.remove("show")
    }

    
    
    if (Index > 959) {
        firstSecCanvas.classList.remove("show")
    }


    currentFirstSecIndex = currnetFirstSecIndexNum;



    previousFirstSecIndexNum = currnetFirstSecIndexNum;
    if (currentFirstSecIndex < 0) {
        currentFirstSecIndex = 0;
    }
    if(currentFirstSecIndex >=940) {
        currentFirstSecIndex = 940
    }




    var setImageCity = function (newLocation) {
    firstSecCanvasContext.fillStyle = "#fff" ;
    firstSecCanvasContext.fillRect(0, 0, firstSecCanvas.width, firstSecCanvas.height);
    firstSecCanvasContext.drawImage(firstSecImage[newLocation], 0, 0, firstSecCanvas.width, firstSecCanvas.height);
    
    };


    firstSecImage[0].onload = function () {
    firstSecCanvasContext.fillRect(0, 0, firstSecCanvas.width, firstSecCanvas.height);
    firstSecCanvasContext.drawImage(firstSecImage[currentFirstSecIndex], 0, 0, firstSecCanvas.width, firstSecCanvas.height);
    };


    

    setImageCity(currentFirstSecIndex);
    



    


  })
