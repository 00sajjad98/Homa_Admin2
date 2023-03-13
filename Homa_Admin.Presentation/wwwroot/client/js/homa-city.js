




  var cityImage = new Array();
  var totalImageCount = 319;
  var isRunningCity = false;
  var currentCityIndex = 0;

  var Index = parseInt(window.scrollY / 10);

  for (var i = 1; i <=totalImageCount; i++) {

    var imgCity = new Image();
    var slug = `bg_(${i})`;
    imgCity.src = "/client/imgs/remained-city-svg/new-svg/" + slug + ".svg";
    cityImage.push(imgCity);

  }

//   var previousIndexNum = window.scrollY - 15150;
  var previousIndexNum = parseInt(((window.scrollY - 15150)/10).toString());


  window.addEventListener("scroll" , ()=> {
    Index = parseInt((window.scrollY / 10).toString());
    // var currnetIndexNum = window.scrollY - 15150;
    var currnetIndexNum = parseInt(((window.scrollY - 15150)/10).toString());
    var  cityCanvas = document.getElementById("remained-city-canvas");
    var cityCanvasContext = cityCanvas.getContext("2d");


    // var Delta = 0;

    
    // if(previousIndexNum > currnetIndexNum) {
    //     // Delta = +1
    //     // console.log(Delta)
    //     currentCityIndex -= 1;
    // }
    // else {
    //     // Delta = -1;
    //     // console.log(Delta)
    //     currentCityIndex += 1;
    // }

    if(window.innerWidth <=380) {
      currnetIndexNum = parseInt(((window.scrollY - 15150)/10).toString()-180);
      if(Index > 1685) {
        cityCanvas.classList.add("show");
      }
      else {
        cityCanvas.classList.remove("show");
      }
      currentCityIndex = currnetIndexNum;
    }else if(window.innerWidth <=390) {
      currnetIndexNum = parseInt(((window.scrollY - 15150)/10).toString()-90);
      if(Index > 1650) {
        cityCanvas.classList.add("show");
      }
      else {
        cityCanvas.classList.remove("show");
      }
      currentCityIndex = currnetIndexNum;
    }

    else if(window.innerWidth <=415) {
      currnetIndexNum = parseInt(((window.scrollY - 15150)/10).toString()-90);
      if(Index > 1595) {
        cityCanvas.classList.add("show");
      }
      else {
        cityCanvas.classList.remove("show");
      }
      currentCityIndex = currnetIndexNum;
    }else if(window.innerWidth <=500){
      currnetIndexNum = parseInt(((window.scrollY - 15150)/10).toString()-90);
      if(Index > 1595) {
        cityCanvas.classList.add("show");
      }
      else {
        cityCanvas.classList.remove("show");
      }
      currentCityIndex = currnetIndexNum;
    }else if(window.innerWidth <=590) {
      currnetIndexNum = parseInt(((window.scrollY - 15150)/10).toString()-45);
      if(Index > 1580) {
        cityCanvas.classList.add("show");
      }
      else {
        cityCanvas.classList.remove("show");
      }
      currentCityIndex = currnetIndexNum;
    }
    else {
      if(Index > 1540) {
        cityCanvas.classList.add("show");
      }
      else {
        cityCanvas.classList.remove("show");
      }
    }
    

    currentCityIndex = currnetIndexNum;


    previousIndexNum = currnetIndexNum;

    console.log(currentCityIndex)
    
    // console.log(currentCityIndex)
    
    // if (Delta == -1) currentCityIndex += 1;
    // if (Delta == 1) currentCityIndex -= 1;
    if (currnetIndexNum < 0) {
        currentCityIndex = 0;
    }
    if(currentCityIndex >=319) {
        currentCityIndex = 319
    }
    // if (currnetIndexNum >= (currentCityIndex - 1)) {
    //     currnetIndexNum = (currentCityIndex - 1);
    // }

    // if(Index <= 1540) {
    //   cityCanvas.classList.remove("show")
    // }




    // if(Index > 1828) {
    //   cityCanvas.classList.remove("show")
    // }
    // else {
    //   cityCanvas.classList.add("show")
    // }


    var setImageCity = function (newLocation) {
    // drawImage takes 5 arguments: image, x, y, width, height
    cityCanvasContext.fillStyle = "#fff" ;
    cityCanvasContext.fillRect(0, 0, cityCanvas.width, cityCanvas.height);
    cityCanvasContext.drawImage(cityImage[newLocation], 0, 0, 1200, 1080);
    
    };


    cityImage[0].onload = function () {
    // firstGetContext.fillStyle = "unset"
    cityCanvasContext.fillRect(0, 0, cityCanvas.width, cityCanvas.height);
    cityCanvasContext.drawImage(cityImage[currentCityIndex], 0, 0, 1200, 1080);
    // startShowingFirstAnime();
    };

    


    setImageCity(currentCityIndex);
    



    


  })








//   var cityImage = new Array();
//   var totalImageCount = 360;
//   var isRunningCity = false;
//   var currentCityIndex = 0;

//   var Index = parseInt(window.scrollY / 10);

//   for (var i = 1; i < totalImageCount; i++) {

//     var imgCity = new Image();
//     var slug = `bg_(${i})`;
//     imgCity.src = "/public/imgs/remained-city-svg/" + slug + ".svg";
//     cityImage.push(imgCity);

//   }

// //   var previousIndexNum = window.scrollY - 15150;
//   var previousIndexNum = parseInt(((window.scrollY - 15150)/10).toString());


//   window.addEventListener("scroll" , ()=> {
//     Index = parseInt((window.scrollY / 10).toString());
//     // var currnetIndexNum = window.scrollY - 15150;
//     var currnetIndexNum = parseInt(((window.scrollY - 15150)/10).toString());
//     var  cityCanvas = document.getElementById("remained-city-canvas");
//     var cityCanvasContext = cityCanvas.getContext("2d");


//     // var Delta = 0;

    
//     if(previousIndexNum > currnetIndexNum) {
//         // Delta = +1
//         // console.log(Delta)
//         currentCityIndex -= 1;
//     }
//     else {
//         // Delta = -1;
//         // console.log(Delta)
//         currentCityIndex += 1;
//     }

//     console.log(currentCityIndex)

//     previousIndexNum = currnetIndexNum;
    
    
//     // if (Delta == -1) currentCityIndex += 1;
//     // if (Delta == 1) currentCityIndex -= 1;
//     if (currnetIndexNum < 0) {
//         currentCityIndex = 0;
//     }
//     if (currnetIndexNum >= (currentCityIndex - 1)) {
//         currnetIndexNum = (currentCityIndex - 1);
//     }

//     console.log(currentCityIndex)

//     var setImageCity = function (newLocation) {
//     // drawImage takes 5 arguments: image, x, y, width, height
//     cityCanvasContext.fillStyle = "#fff" ;
//     cityCanvasContext.fillRect(0, 0, cityCanvas.width, cityCanvas.height);
//     cityCanvasContext.drawImage(cityImage[newLocation], 0, 0, 1200, 1080);
    
//     };


//     cityImage[0].onload = function () {
//     // firstGetContext.fillStyle = "unset"
//     cityCanvasContext.fillRect(0, 0, cityCanvas.width, cityCanvas.height);
//     cityCanvasContext.drawImage(cityImage[currnetIndexNum], 0, 0, 1200, 1080);
//     // startShowingFirstAnime();
//     };


//     setImageCity(parseInt(currentCityIndex*4.5));
    



    


//   })