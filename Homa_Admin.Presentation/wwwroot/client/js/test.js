var Index = parseInt(window.scrollY / 10);
window.addEventListener("DOMContentLoaded" , () => {
  window.scrollTo(0,0)
})

window.addEventListener("load", () => {
    const basicBranding = document.querySelector(".basic-branding");
    basicBranding.classList.add("show");

    
  });
  var topArrow = document.querySelector(".top-arrow-detail");
  var bottomArrow = document.querySelector(".bottom-arrow-detail");

  var contextContainer = document.querySelector(".basic-branding-container");
  window.addEventListener("load", ()=> {
    topArrow.style = "visibility: visible; opacity: 0; transition:all 0.5s ease-in-out";
    contextContainer.classList.add("active-bottom");
    contextContainer.classList.remove("active-top");
  });
  var startBrandingBtn = document.querySelector(".start-branding-section");
  var contentWrapper = document.querySelector(".content-wrapper");
  var contentWrapperHeight = contentWrapper.scrollHeight;
  var difference = contentWrapperHeight - contentWrapper.clientHeight;
  contentWrapper.scrollTo(0,0)
  console.log(contentWrapper.scrollTop)
  const showBottom = (e) => {
    contentWrapper.scrollBy(0,100);
    if((contentWrapper.scrollTop+100) >= difference) {
      bottomArrow.style="visibility:hidden; opacity:0; transition:all 0.5s ease-in-out";
      startBrandingBtn.classList.add("active");
      contextContainer.classList.remove("active-bottom");
    }
    else {
      bottomArrow.style="visibility:visible; opacity:1; transition:all 0.5s ease-in-out;"
      startBrandingBtn.classList.remove("active")
    }
    if((contentWrapper.scrollTop+100) <= difference && (contentWrapper.scrollTop+100) > 0 ) {
      topArrow.style="visibility:visible; opacity:1; transition:all 0.5s ease-in-out";
      contextContainer.classList.add("active-top")
    }
    console.log(contentWrapper.scrollTop)
  }

  const showTop = () => {
    contentWrapper.scrollBy(0,-100);
    if((contentWrapper.scrollTop) <= 100 ) {
      topArrow.style="visibility:hidden; opacity:0; transition:all 0.5s ease-in-out";
      bottomArrow.style="visibility:visible; opacity:1; transition:all 0.5s ease-in-out";
      startBrandingBtn.classList.remove("active");
      contextContainer.classList.remove("active-top");
    }
    else {
      topArrow.style="visibility:visible; opacity:1; transition:all 0.5s ease-in-out";
      contextContainer.classList.add("active-top");
    }
    if((contentWrapper.scrollTop-100) <= difference && (contentWrapper.scrollTop-100) > 0 ) {
      bottomArrow.style="visibility:visible; opacity:1; transition:all 0.5s ease-in-out";
      startBrandingBtn.classList.remove("active")
      contextContainer.classList.add("active-bottom");
    }
    console.log(contentWrapper.scrollTop)
  }

  // Move To Steps

const MoveToStep1 = (e) => {
  // if(window.innerWidth<=500) {
  //   window.scrollTo(0,1581)
  // }
  // else if (window.innerWidth<=991) {
  //   window.scrollTo(0,1591)
  // }
  // else {
  //   // window.scrollTo(0,1610)
  //   window.scrollTo(0,101)
  // }
  window.scrollTo(0,101)
}

const MoveToStep2 = () => {
  // if(window.innerWidth<=500) {
  //   window.scrollTo(0,2901)
  // }
  // else if(window.innerWidth<=991) {
  //   window.scrollTo(0,3071)
  // }
  // else {
  //   // window.scrollTo(0,2671)
  //   window.scrollTo(0,301)
  // }
  window.scrollTo(0,301)
}

const MoveToStep3 = () => {
  // if(window.innerWidth <=500) {
  //   window.scrollTo(0,4221)
  // }
  // else if(window.innerWidth<=991) {
  //   window.scrollTo(0,4410)
  // }
  // else {
  //   // window.scrollTo(0,3791)
  //   window.scrollTo(0,501)
  // }
  window.scrollTo(0,501)
}

const MoveToStep4 = () => {
  // if(window.innerWidth <=500) {
  //   window.scrollTo(0,5521)
  // }
  // else if(window.innerWidth<=991) {
  //   window.scrollTo(0,5671)
  // }
  // else {
  //   // window.scrollTo(0,4921)
  //   window.scrollTo(0,701)
  // }
  window.scrollTo(0,701)

}

const MoveToStep5 = () => {
  // if(window.innerWidth <=500) {
  //   window.scrollTo(0,6971)
  // }
  // else if (window.innerWidth<=991) {
  //   window.scrollTo(0,7211)
  // }
  // else {
  //   // window.scrollTo(0,6041)
  //   window.scrollTo(0,901)
  // }
  window.scrollTo(0,901)

}

// End Move To Steps


  var images1 = new Array();
  var images2 = new Array();
  var images3 = new Array();
  var images4 = new Array();
  var images5 = new Array();
  var totalFirstImage = 359;
  var totalSecondImage = 230;
  var totalThirdImage = 270;
  var totalFourthImage = 390;
  var totalFifthImage = 270;
  var currentLocation = 0;
  var currentLocation2 = 0;
  var currentLocation3 = 0;
  var currentLocation4 = 0;
  var currentLocation5 = 0;
  var isRunning = false;
  var isRunning2 = false;
  var isRunning3 = false;
  var isRunning4 = false;
  var isRunning5 = false;


  for (var i = 1; i <=totalFirstImage; i++) {

    var img = new Image();
    var slug = `svg1_(${i})`;
    img.src = "/client/imgs/branding/section-1/svg-motion/" + slug + ".svg";
    images1.push(img);

  }

  for (var ii = 1 ; ii <=totalSecondImage ; ii++) {

    var img2 = new Image();
    var slug2 = `svg2_(${ii})`;
      img2.src = "/client/imgs/branding/section-2/svg-motion/" + slug2 + ".svg";
    images2.push(img2);
  }

  for (var iii = 1 ; iii <=totalThirdImage ; iii++) {

    var img3 = new Image();
    var slug3 = `svg3_(${iii})`;
      img3.src = "/client/imgs/branding/section-3/svg-motion/" + slug3 + ".svg";
    images3.push(img3);

  }

  for (var ix = 1 ; ix <=totalFourthImage ; ix++) {

    var img4 = new Image();
    var slug4 = `svg4_(${ix})`;
      img4.src = "/client/imgs/branding/section-4/svg-motion/" + slug4 + ".svg";
    images4.push(img4);

  }

  for (var iix = 1 ; iix <=totalFifthImage ; iix++) {

    var img5 = new Image();
    var slug5 = `svg5_(${iix})`;
      img5.src = "/client/imgs/branding/section-5/svg-motion/" + slug5 + ".svg";
    images5.push(img5);

  }


      var firstCanvas = document.getElementById("svg1");
      var secondCanvas = document.getElementById("svg2");
      var thirdCanvas = document.getElementById("svg3");
      var fourthCanvas = document.getElementById("svg4");
      var fifthCanvas = document.getElementById("svg5");
      var firstGetContext = firstCanvas.getContext("2d");
      var secondGetContext = secondCanvas.getContext("2d");
      var thirdGetContext = thirdCanvas.getContext("2d");
      var fourthGetContext = fourthCanvas.getContext("2d");
      var fifthGetContext = fifthCanvas.getContext("2d");
      var rect1 = firstCanvas.getBoundingClientRect();    
      var rect2 = secondCanvas.getBoundingClientRect();
      var rect3 = thirdCanvas.getBoundingClientRect();
      var rect4 = fourthCanvas.getBoundingClientRect();
      var rect5 = fifthCanvas.getBoundingClientRect();
      var allCanvasWrapper = document.querySelectorAll(".step-animated-svg");

      var dpr = window.devicePixelRatio;
      firstCanvas.width = rect1.width * dpr*4;
      secondCanvas.width = rect2.width * dpr*4;
      thirdCanvas.width = rect3.width * dpr*4;
      fourthCanvas.width = rect4.width * dpr*4;
      fifthCanvas.width = rect5.width * dpr*4;

      firstCanvas.height = rect1.height * dpr*5;
      secondCanvas.height = rect2.height * dpr*5;
      thirdCanvas.height = rect3.height * dpr*5;
      fourthCanvas.height = rect4.height * dpr*5;
      fifthCanvas.height = rect5.height * dpr*5;

      // Set the "drawn" size of the canvas
      firstCanvas.style.width = `${rect1.width*4}px`;
      firstCanvas.style.height = `${rect1.height*5}px`;
      secondCanvas.style.width = `${rect2.width*4}px`;
      secondCanvas.style.height = `${rect2.height*5}px`;
      thirdCanvas.style.width = `${rect3.width*4}px`;
      thirdCanvas.style.height = `${rect3.height*5}px`;
      fourthCanvas.style.width = `${rect4.width*4}px`;
      fourthCanvas.style.height = `${rect4.height*5}px`;
      fifthCanvas.style.width = `${rect5.width*4}px`;
      fifthCanvas.style.height = `${rect5.height*5}px`;

      






  window.addEventListener("scroll", () => {

    // StepsWrapper

    const allStepsWrapper = document.querySelectorAll(".all-steps-wrapper");
    const basicBrandingWrapper = document.querySelector(".basic-branding-wrapper");
    const BrandingPageHeader = document.querySelector(".branding-page-title");


    // End StepsWrapper



    // Images
    // End Images
    // const firstCanvas = document.getElementById("svg1");
    // const secondCanvas = document.getElementById("svg2");
    // const thirdCanvas = document.getElementById("svg3");
    // const fourthCanvas = document.getElementById("svg4");
    // const fifthCanvas = document.getElementById("svg5");
    // var firstGetContext = firstCanvas.getContext("2d");
    // var secondGetContext = secondCanvas.getContext("2d");
    // var thirdGetContext = thirdCanvas.getContext("2d");
    // var fourthGetContext = fourthCanvas.getContext("2d");
    // var fifthGetContext = fifthCanvas.getContext("2d");


    

  
    var newTest1 = setInterval(() => {

        // if(Index > 140) {
        if(Index >= 5) {
            
          if(currentLocation >= 358) {
            clearInterval(newTest1)
          }
          else {
            currentLocation += 1;
          }
        }
        else {
            clearInterval(newTest1)
          }
        // if(Index > 250) {
        if(Index >= 25) {
          clearInterval(newTest1)
        }
        // if(window.innerWidth <=500) {
        //   if(Index > 70) {
            
        //     if(currentLocation >= 358) {
        //       clearInterval(newTest1)
        //     }
        //     else {
        //       currentLocation += 1;
        //     }
        //   }
        //   else {
        //     clearInterval(newTest1)
        //   }
        //   if(Index > 200) {
        //     clearInterval(newTest1)
        //   }
        // }
        setImage1(currentLocation);
        
    // } , 359);
    } , 180);
    

    var newTest2 = setInterval(() => {

        // if(Index > 250) {
        if(Index >= 25) {
          if(currentLocation2 >= 229) {
            clearInterval(newTest2)
          }
          else {
            currentLocation2 +=1
          }
        }
        else {
          clearInterval(newTest2)
        }
        // if(Index > 360) {
        if(Index >= 45) {
          clearInterval(newTest2)
        }

        // if(window.innerWidth <=500) {
        //   if(Index > 200) {
        //     if(currentLocation2 >= 229) {
        //       clearInterval(newTest2)
        //     }
        //     else {
        //       currentLocation2 +=1
        //     }
        //   }
        //   else {
        //     clearInterval(newTest2)
        //   }
        //   if(Index > 330) {
        //     clearInterval(newTest2)
        //   }
        // }
        // else if(window.innerWidth <=991) {
        //   if(Index > 220) {
        //     if(currentLocation2 >= 229) {
        //       clearInterval(newTest2)
        //     }
        //     else {
        //       currentLocation2 +=1
        //     }
        //   }
        //   else {
        //     clearInterval(newTest2)
        //   }
        //   if(Index > 350) {
        //     clearInterval(newTest2)
        //   }
        // } 
        setImage2(currentLocation2);


    // } , 230);
    } , 115);
    var newTest3 = setInterval(() => {

        // if(Index > 360) {
        if(Index >= 45) {
          if(currentLocation3 >= 269) {
            clearInterval(newTest3);
          }
          else {
            currentLocation3 +=1;
          }
        }
        // if(Index > 435) {
        if(Index >= 65) {
          clearInterval(newTest3);
        }

        // if(window.innerWidth <=500) {
        //   if(Index > 330) {
        //     if(currentLocation >= 269) {
        //       clearInterval(newTest3);
        //     }
        //     else {
        //       currentLocation3 +=1;
        //     }
        //   }
        //   if(Index > 460) {
        //     clearInterval(newTest3);
        //   }
        // }
        // else if(window.innerWidth<=991) {
        //   if(Index > 350) {
        //     if(currentLocation >= 269) {
        //       clearInterval(newTest3);
        //     }
        //     else {
        //       currentLocation3 +=1;
        //     }
        //   }
        //   if(Index > 480) {
        //     clearInterval(newTest3);
        //   }
        // }

        setImage3(currentLocation3)


    // } , 270);
    } , 85);

    var newTest4 = setInterval(() => {


        // if(Index > 435) {
        if(Index >=65) {
          if(currentLocation4 >= 380) {
            clearInterval(newTest4)
          }
          else {
            currentLocation4 +=1;
          }
        }
        else {
          clearInterval(newTest4)
        }
        // if(Index > 510) {
        if(Index >= 85) {
          clearInterval(newTest4);
        }
        // setImage4(currentLocation4);

        // if(window.innerWidth <=500) {
        //   if(Index > 460) {
        //     if(currentLocation4 >= 389) {
        //       clearInterval(newTest4)
        //     }
        //     else {
        //       currentLocation4 +=1;
        //     }
        //   }
        //   // setImage4(currentLocation4);
        //   if(Index > 610) {
        //     clearInterval(newTest4);
        //   } 
        // }
        // else if(window.innerWidth<=991) {
        //   if(Index > 480) {
        //     if(currentLocation4 >= 389) {
        //       clearInterval(newTest4)
        //     }
        //     else {
        //       currentLocation4 +=1;
        //     }
        //   }
        //   // setImage4(currentLocation4);
        //   if(Index > 630) {
        //     clearInterval(newTest4);
        //   } 
        // }

        setImage4(currentLocation4);

    // } , 390);
    } , 195);

    var newTest5 = setInterval(() => {

        // if(isRunning5) {
        //     currentLocation5 += 1;
        //     if(currentLocation5 === totalFifthImage) {
        //         currentLocation5 = 0;
        //     }
        //     setImage5(currentLocation5);
        // }
        // else {
        //     clearInterval(newTest5)
        // }

        // if(Index > 510) {
        if(Index >= 85) {
          if(currentLocation5 >= 269) {
            clearInterval(newTest5)
          }
          else {
            currentLocation5 +=1
          }
        }
        else {
          clearInterval(newTest5)
        }
        // setImage5(currentLocation5);
        // if(window.innerWidth <=500) {
        //   if(Index > 610) {
        //     if(currentLocation5 >= 269) {
        //       clearInterval(newTest5)
        //     }
        //     else {
        //       currentLocation5 +=1
        //     }
        //     // setImage5(currentLocation);
        //   }
        //   else {
        //     clearInterval(newTest5)
        //   }
        // }
        // else if(window.innerWidth<=991) {
        //   if(Index > 630) {
        //     if(currentLocation5 >= 269) {
        //       clearInterval(newTest5)
        //     }
        //     else {
        //       currentLocation5 +=1
        //     }
        //     // setImage5(currentLocation);
        //   }
        //   else {
        //     clearInterval(newTest5)
        //   }
        // }
        setImage5(currentLocation5);



    // } , 270);
    } , 135);

  
    // Branding Page
    
    const fifithStepWrapper = document.querySelector(".fifth-step-wrapper");
    const brandingIndicatorsWrapper = document.querySelector(".branding-indicators-wrapper");
    const brandingMainFooter = document.querySelector(".branding-main-footer");



    const moveUpwardsSteps = (element, y, speed = 1, seconds = 0.5) => {
      element.style.transform = `translateY(-${(Index - y) * speed}%)`;
      // element.style.transition = `all ${seconds}s linear`;
    };
  
    // Branding Indicators
  
    const stepIndicators = document.getElementsByClassName("step-navs");
    const stepIndicatorsContainer = document.querySelector(".step-indicators");
  
    // End Branding Indicators

   
  
    // Sections
    const basicBranding = document.querySelector(".basic-branding");
    const firstStepSec = document.querySelector(".step-one");
    const scndStepSec = document.querySelector(".step-two");
    const thrdStepSec = document.querySelector(".step-three");
    const frthStepSec = document.querySelector(".step-four");
    const fifthStepSec = document.querySelector(".step-five");
    // End Sections

    if(Index > 5) {
      basicBranding.classList.add("go-top");
    }
    else {
      basicBranding.classList.remove("go-top")
    }
  
    if (Index >= 5) {
      // firstStepSec.classList.add("show");
      // stepIndicatorsContainer.classList.add("show");
      // stepIndicators[0].classList.add("active");
      // moveUpwardsSteps(allStepsWrapper[0],70);
      firstStepSec.classList.add("show");
      brandingIndicatorsWrapper.classList.add("show");
      stepIndicatorsContainer.classList.add("show");
      stepIndicators[0].classList.add("active");
    } else {
      brandingIndicatorsWrapper.classList.remove("show")
      basicBranding.classList.add("show");
      firstStepSec.classList.remove("show");
      stepIndicatorsContainer.classList.remove("show");
      // moveUpwardsSteps(allStepsWrapper[0],Index);

    }
    
  
    if (Index >=25) {
      firstStepSec.classList.add("go-top");
      scndStepSec.classList.add("show");
      stepIndicators[1].classList.add("active");
      stepIndicators[0].classList.remove("active");
      // moveUpwardsSteps(allStepsWrapper[1],180)
    } else {
      firstStepSec.classList.remove("go-top");
      scndStepSec.classList.remove("show");
      stepIndicators[1].classList.remove("active");
      stepIndicators[0].classList.add("active");
      // moveUpwardsSteps(allStepsWrapper[1],Index)

    }
  
    if (Index >= 45) {
      thrdStepSec.classList.add("show");
      // scndStepSec.classList.remove("show");
      scndStepSec.classList.add("go-top");
      stepIndicators[1].classList.remove("active");
      stepIndicators[2].classList.add("active");
      // moveUpwardsSteps(allStepsWrapper[2],290)
    } else {
      thrdStepSec.classList.remove("show");
      scndStepSec.classList.remove("go-top")
      stepIndicators[2].classList.remove("active");
      // moveUpwardsSteps(allStepsWrapper[2],Index)
    }
  
    if (Index >= 65) {
      frthStepSec.classList.add("show");
      thrdStepSec.classList.add("go-top");
      stepIndicators[2].classList.remove("active");
      stepIndicators[3].classList.add("active");
      // moveUpwardsSteps(allStepsWrapper[3],400)
    } else {
      frthStepSec.classList.remove("show");
      thrdStepSec.classList.remove("go-top")
      stepIndicators[3].classList.remove("active");
      // moveUpwardsSteps(allStepsWrapper[3],Index)

    }
  
    if (Index >= 85) {
      frthStepSec.classList.add("go-top");
      fifthStepSec.classList.add("show");
      stepIndicators[4].classList.add("active");
      stepIndicators[3].classList.remove("active");
      brandingIndicatorsWrapper.classList.add("go-top");
      // moveUpwardsSteps(allStepsWrapper[4],510)
      
    } else {
      brandingIndicatorsWrapper.classList.remove("go-top");
      fifthStepSec.classList.remove("show");
      frthStepSec.classList.remove("go-top")
      stepIndicators[4].classList.remove("active");
      // moveUpwardsSteps(allStepsWrapper[4],Index)


    }

    if(Index > 100) {
      fifthStepSec.classList.add("go-top")
      brandingIndicatorsWrapper.classList.add("go-top");
      brandingMainFooter.classList.add("show");

    }

    else {
      brandingMainFooter.classList.remove("show");
      fifthStepSec.classList.remove("go-top");
      brandingIndicatorsWrapper.classList.remove("go-top");

    }

    // if(Index > 30) {
    //     basicBranding.classList.add("go-top");
    // }

    // else {
    //     basicBranding.classList.remove("go-top")
    // }
  
    // if (Index > 70) {
    //   firstStepSec.classList.add("show");
    //   stepIndicatorsContainer.classList.add("show");
    //   stepIndicators[0].classList.add("active");
    //   moveUpwardsSteps(allStepsWrapper[0],70)
    // } else {
    //   basicBranding.classList.add("show");
    //   firstStepSec.classList.remove("show");
    //   stepIndicatorsContainer.classList.remove("show");
    //   moveUpwardsSteps(allStepsWrapper[0],Index)

    // }
    
  
    // if (Index > 180) {
    //   firstStepSec.classList.remove("show");
    //   scndStepSec.classList.add("show");
    //   stepIndicators[1].classList.add("active");
    //   stepIndicators[0].classList.remove("active");
    //   moveUpwardsSteps(allStepsWrapper[1],180)
    // } else {
    //   scndStepSec.classList.remove("show");
    //   stepIndicators[1].classList.remove("active");
    //   stepIndicators[0].classList.add("active");
    //   moveUpwardsSteps(allStepsWrapper[1],Index)

    // }
  
    // if (Index > 290) {
    //   thrdStepSec.classList.add("show");
    //   scndStepSec.classList.remove("show");
    //   stepIndicators[1].classList.remove("active");
    //   stepIndicators[2].classList.add("active");
    //   moveUpwardsSteps(allStepsWrapper[2],290)
    // } else {
    //   thrdStepSec.classList.remove("show");
    //   stepIndicators[2].classList.remove("active");
    //   moveUpwardsSteps(allStepsWrapper[2],Index)

    // }
  
    // if (Index > 400) {
    //   frthStepSec.classList.add("show");
    //   thrdStepSec.classList.remove("show");
    //   stepIndicators[2].classList.remove("active");
    //   stepIndicators[3].classList.add("active");
    //   moveUpwardsSteps(allStepsWrapper[3],400)
    // } else {
    //   frthStepSec.classList.remove("show");
    //   stepIndicators[3].classList.remove("active");
    //   moveUpwardsSteps(allStepsWrapper[3],Index)

    // }
  
    // if (Index > 510) {
    //   frthStepSec.classList.remove("show");
    //   fifthStepSec.classList.add("show");
    //   stepIndicators[4].classList.add("active");
    //   stepIndicators[3].classList.remove("active");
    //   moveUpwardsSteps(allStepsWrapper[4],510)
      
    // } else {
    //   fifthStepSec.classList.remove("show");
    //   stepIndicators[4].classList.remove("active");
    //   moveUpwardsSteps(allStepsWrapper[4],Index)


    // }

    // if(Index > 602) {
    //   moveUpwardsSteps(brandingIndicatorsWrapper,602)

    // }

    // else {
    //   moveUpwardsSteps(brandingIndicatorsWrapper,Index)

    // }

// resposive

    // if(window.innerWidth <=500) {

    //   if(Index > 20) {
    //       moveUpwardsSteps(basicBrandingWrapper,20);
    //       // moveUpwardsSteps(BrandingPageHeader,30,13);
    //   }

    //   else {
    //       moveUpwardsSteps(basicBrandingWrapper,Index);
    //   }
    
    //   if (Index > 70) {
    //     firstStepSec.classList.add("show");
    //     stepIndicatorsContainer.classList.add("show");
    //     stepIndicators[0].classList.add("active");
    //     moveUpwardsSteps(allStepsWrapper[0],70);
    //   } else {
    //     basicBranding.classList.add("show");
    //     firstStepSec.classList.remove("show");
    //     stepIndicatorsContainer.classList.remove("show");
    //     moveUpwardsSteps(allStepsWrapper[0],Index)

    //   }
      
    
    //   if (Index > 200) {
    //     firstStepSec.classList.remove("show");
    //     scndStepSec.classList.add("show");
    //     stepIndicators[1].classList.add("active");
    //     stepIndicators[0].classList.remove("active");
    //     moveUpwardsSteps(allStepsWrapper[1],200)
    //   } else {
    //     scndStepSec.classList.remove("show");
    //     stepIndicators[1].classList.remove("active");
    //     stepIndicators[0].classList.add("active");
    //     moveUpwardsSteps(allStepsWrapper[1],Index)

    //   }
    
    //   if (Index > 330) {
    //     thrdStepSec.classList.add("show");
    //     scndStepSec.classList.remove("show");
    //     stepIndicators[1].classList.remove("active");
    //     stepIndicators[2].classList.add("active");
    //     moveUpwardsSteps(allStepsWrapper[2],330)
    //   } else {
    //     thrdStepSec.classList.remove("show");
    //     stepIndicators[2].classList.remove("active");
    //     moveUpwardsSteps(allStepsWrapper[2],Index)

    //   }
    
    //   if (Index > 460) {
    //     frthStepSec.classList.add("show");
    //     thrdStepSec.classList.remove("show");
    //     stepIndicators[2].classList.remove("active");
    //     stepIndicators[3].classList.add("active");
    //     moveUpwardsSteps(allStepsWrapper[3],460)
    //   } else {
    //     frthStepSec.classList.remove("show");
    //     stepIndicators[3].classList.remove("active");
    //     moveUpwardsSteps(allStepsWrapper[3],Index)

    //   }
    
    //   if (Index > 610) {
    //     frthStepSec.classList.remove("show");
    //     fifthStepSec.classList.add("show");
    //     stepIndicators[4].classList.add("active");
    //     stepIndicators[3].classList.remove("active");
    //     moveUpwardsSteps(allStepsWrapper[4],610)
        
    //   } else {
    //     fifthStepSec.classList.remove("show");
    //     stepIndicators[4].classList.remove("active");
    //     moveUpwardsSteps(allStepsWrapper[4],Index)


    //   }

    //   if(Index > 705) {
    //     moveUpwardsSteps(brandingIndicatorsWrapper,705)

    //   }

    //   else {
    //     moveUpwardsSteps(brandingIndicatorsWrapper,Index)

    //   }
    // }
    // else if (window.innerWidth <=991) {
    //   if (Index > 220) {
    //     firstStepSec.classList.remove("show");
    //     scndStepSec.classList.add("show");
    //     stepIndicators[1].classList.add("active");
    //     stepIndicators[0].classList.remove("active");
    //     moveUpwardsSteps(allStepsWrapper[1],220)
    //   } else {
    //     scndStepSec.classList.remove("show");
    //     stepIndicators[1].classList.remove("active");
    //     stepIndicators[0].classList.add("active");
    //     moveUpwardsSteps(allStepsWrapper[1],Index)

    //   }
    
    //   if (Index > 350) {
    //     thrdStepSec.classList.add("show");
    //     scndStepSec.classList.remove("show");
    //     stepIndicators[1].classList.remove("active");
    //     stepIndicators[2].classList.add("active");
    //     moveUpwardsSteps(allStepsWrapper[2],350)
    //   } else {
    //     thrdStepSec.classList.remove("show");
    //     stepIndicators[2].classList.remove("active");
    //     moveUpwardsSteps(allStepsWrapper[2],Index)

    //   }
    
    //   if (Index > 480) {
    //     frthStepSec.classList.add("show");
    //     thrdStepSec.classList.remove("show");
    //     stepIndicators[2].classList.remove("active");
    //     stepIndicators[3].classList.add("active");
    //     moveUpwardsSteps(allStepsWrapper[3],480)
    //   } else {
    //     frthStepSec.classList.remove("show");
    //     stepIndicators[3].classList.remove("active");
    //     moveUpwardsSteps(allStepsWrapper[3],Index)

    //   }
    
    //   if (Index > 630) {
    //     frthStepSec.classList.remove("show");
    //     fifthStepSec.classList.add("show");
    //     stepIndicators[4].classList.add("active");
    //     stepIndicators[3].classList.remove("active");
    //     moveUpwardsSteps(allStepsWrapper[4],630)
        
    //   } else {
    //     fifthStepSec.classList.remove("show");
    //     stepIndicators[4].classList.remove("active");
    //     moveUpwardsSteps(allStepsWrapper[4],Index)


    //   }

    //   if(Index > 736) {
    //     moveUpwardsSteps(brandingIndicatorsWrapper,736)

    //   }

    //   else {
    //     moveUpwardsSteps(brandingIndicatorsWrapper,Index)

    //   }
    // }



  

    var setImage1 = function (newLocation) {
        firstGetContext.clearRect(0, 0, firstCanvas.width, firstCanvas.height);
        firstGetContext.drawImage(images1[newLocation], 0, 0, firstCanvas.width, firstCanvas.height);
        
      };
      var setImage2 = function (newLocation) {
        secondGetContext.clearRect(0, 0, secondCanvas.width, secondCanvas.height);
        secondGetContext.drawImage(images2[newLocation], 0, 0, secondCanvas.width, secondCanvas.height);
      };

      var setImage3 = function (newLocation) {
        thirdGetContext.clearRect(0, 0, thirdCanvas.width, thirdCanvas.height);
        thirdGetContext.drawImage(images3[newLocation], 0, 0, thirdCanvas.width, thirdCanvas.height);
      };

      var setImage4 = function (newLocation) {
        fourthGetContext.clearRect(0, 0, fourthCanvas.width, fourthCanvas.height);
        fourthGetContext.drawImage(images4[newLocation], 0, 0, fourthCanvas.width, fourthCanvas.height);
      };

      var setImage5 = function (newLocation) {
        fifthGetContext.clearRect(0, 0, fifthCanvas.width, fifthCanvas.height);
        fifthGetContext.drawImage(images5[newLocation], 0, 0, fifthCanvas.width, fifthCanvas.height);
      };
    
      images1[0].onload = function () {
        firstGetContext.clearRect(0, 0, firstCanvas.width, firstCanvas.height);
        firstGetContext.drawImage(images1[currentLocation], 0, 0, firstCanvas.width, firstCanvas.height);
      };
      images2[0].onload = function () {
        secondGetContext.clearRect(0, 0, secondCanvas.width, secondCanvas.height);
        secondGetContext.drawImage(images2[currentLocation2], 0, 0, secondCanvas.width, secondCanvas.height);
      };
      images3[0].onload = function () {
        thirdGetContext.clearRect(0, 0, thirdCanvas.width, thirdCanvas.height);
        thirdGetContext.drawImage(images3[currentLocation3], 0, 0, thirdCanvas.width, thirdCanvas.height);
      };
      images4[0].onload = function () {
        fourthGetContext.clearRect(0, 0, fourthCanvas.width, fourthCanvas.height);
        fourthGetContext.drawImage(images4[currentLocation4], 0, 0, fourthCanvas.width, fourthCanvas.height);
      };
      images5[0].onload = function () {
        fifthGetContext.clearRect(0, 0, fifthCanvas.width, fifthCanvas.height);
        fifthGetContext.drawImage(images5[currentLocation5], 0, 0, fifthCanvas.width, fifthCanvas.height);
      };


  });
  





      

	  