

 var Index = parseInt(window.scrollY/10).toString();
 var ShadowImgTag = new Array();
 var scrollArrow = new Array();
 var othersArrow = new Array();
 var TotalShadowCount = 908;
 var TotalScrollArrow = 20;
 var TotalOthersArrow = 20;
 // var TotalShadowCount = 609;
 var CurrentShadowIndex = 0;
 var CurrentScrollArrow = 0;
 var CurrentOthersArrow = 0;


 for (let i =1; i<TotalShadowCount;i++) {
     var shadowImg = new Image();
     var shadowSlug = `bg_(${i})`;
     // shadowImg.src = `/public/imgs/works-shadow-svg/shadow-test/${shadowSlug}.svg`;
     shadowImg.src = `/client/imgs/works-shadow-svg/shadow-test/${shadowSlug}.svg`;
     ShadowImgTag.push(shadowImg);
 }

 for (let ii=0 ; ii<=TotalScrollArrow ; ii++) {
    var scrollImg = new Image();
    var scrollSlug = `Untitled-${ii}`;
     scrollImg.src =`/client/imgs/scroll-section/arrow-2/${scrollSlug}.svg`;
    scrollArrow.push(scrollImg);
 }

 for (let iii=0 ; iii<=TotalOthersArrow ; iii++) {
    var otehrsImg = new Image();
    var otherSlug = `arrow-shape_(${iii})`;
     otehrsImg.src =`/client/imgs/other-clients-arrow/${otherSlug}.svg`;
    othersArrow.push(otehrsImg);
 }

//  window.addEventListener("DOMContentLoaded", ()=> {
    var scrollArrowC = document.getElementById("scroll-arrow-canvas");
    var ScrollArrowCx = scrollArrowC.getContext("2d" , {alpha:true});
    var OthersArrow = document.getElementById("client-arrow-canvas");
    var OthersArrowCx = OthersArrow.getContext("2d" , {alpha:true});

    setInterval(()=> {
        CurrentScrollArrow+=1;
        CurrentOthersArrow+=1;
        if(CurrentScrollArrow === TotalScrollArrow) {
            CurrentScrollArrow = 1;
        }
        if(CurrentOthersArrow === TotalOthersArrow) {
            CurrentOthersArrow = 1;
        }

        SetScrollArrow(CurrentScrollArrow);
        SetOthersArrow(CurrentOthersArrow);
    } , 30)

    var SetScrollArrow = function (newIndex2){
        ScrollArrowCx.fillStyle = "#fff";
        ScrollArrowCx.fillRect(0,0,scrollArrowC.width , scrollArrowC.height);
        ScrollArrowCx.drawImage(scrollArrow[newIndex2],0,0,scrollArrowC.width,scrollArrowC.height);
    }
    var SetOthersArrow = function (newIndex3){
        OthersArrowCx.fillStyle = "#fff";
        OthersArrowCx.clearRect(0,0,OthersArrow.width , OthersArrow.height);
        OthersArrowCx.drawImage(othersArrow[newIndex3],0,0,OthersArrow.width,OthersArrow.height);
    }
    scrollArrow[0].onload = function() {
        // ShadowCanvasContext.fillStyle = "transparent";
        ScrollArrowCx.fillRect(0,0,scrollArrowC.width , scrollArrowC.height);
        ScrollArrowCx.drawImage(scrollArrow[CurrentScrollArrow],0,0,scrollArrowC.width,scrollArrowC.height)
    }
    othersArrow[0].onload = function() {
        // ShadowCanvasContext.fillStyle = "transparent";
        OthersArrowCx.clearRect(0,0,OthersArrow.width , OthersArrow.height);
        OthersArrowCx.drawImage(scothersArrowrollArrow[CurrentScrollArrow],0,0,OthersArrow.width,OthersArrow.height)
    }
    // scrollImageAnimation;
    
    // SetScrollArrow(CurrentScrollArrow)
//  })

//  var previousIndex = parseInt(window.scrollY/10).toString();

 window.addEventListener("scroll" , ()=> {

     var ShadowCanvas = document.getElementById("works-shadow-canvas");
     ShadowCanvasContext = ShadowCanvas.getContext("2d" , {alpha:true});

     Index = parseInt(window.scrollY/10).toString();
     var currentIndex = parseInt(window.scrollY/10).toString()-959;
     CurrentShadowIndex = currentIndex;
    //  previousIndex = currentIndex;

     const dpr = window.devicePixelRatio;
     const rect = ShadowCanvas.getBoundingClientRect();

     // Set the "actual" size of the canvas
     ShadowCanvas.width = rect.width * dpr;
     ShadowCanvas.height = rect.height * dpr;

     // Scale the context to ensure correct drawing operations
     ShadowCanvasContext.scale(dpr, dpr);

     // Set the "drawn" size of the canvas
     ShadowCanvas.style.width = `${rect.width}px`;
     ShadowCanvas.style.height = `${rect.height}px`;

     if(window.innerWidth) {
        if(Index > 959) {
            ShadowCanvas.classList.add("show")
         }
        else {
        ShadowCanvas.classList.remove("show")
        }
        
        if(Index > 1690) {
            ShadowCanvas.classList.remove("show")
        }
     }else if(window.innerWidth <=390) {
        if(Index > 959) {
            ShadowCanvas.classList.add("show")
         }
        else {
        ShadowCanvas.classList.remove("show")
        }
        
        if(Index > 1650) {
            ShadowCanvas.classList.remove("show")
        }
     }

     else if(window.innerWidth <=415) {
        if(Index > 959) {
            ShadowCanvas.classList.add("show")
         }
        else {
        ShadowCanvas.classList.remove("show")
        }
        
        if(Index > 1630) {
            ShadowCanvas.classList.remove("show")
        }
     }
     else if(window.innerWidth <=450){
        if(Index > 959) {
            ShadowCanvas.classList.add("show")
         }
        else {
        ShadowCanvas.classList.remove("show")
        }
        
        if(Index > 1620) {
            ShadowCanvas.classList.remove("show")
        }
    
      }else if (window.innerWidth <=470){
        if(Index > 959) {
            ShadowCanvas.classList.add("show")
         }
        else {
        ShadowCanvas.classList.remove("show")
        }
        
        if(Index > 1620) {
            ShadowCanvas.classList.remove("show")
        }
     }else if(window.innerWidth <=500) {
        if(Index > 959) {
            ShadowCanvas.classList.add("show")
         }
        else {
        ShadowCanvas.classList.remove("show")
        }
        
        if(Index > 1595) {
            ShadowCanvas.classList.remove("show")
        }

     }else if(window.innerWidth <=700) {
        if(Index > 959) {
            ShadowCanvas.classList.add("show")
         }
        else {
        ShadowCanvas.classList.remove("show")
        }
        
        if(Index > 1595) {
            ShadowCanvas.classList.remove("show")
        }
     }else {
        if(Index > 959) {
            ShadowCanvas.classList.add("show")
         }
        else {
        ShadowCanvas.classList.remove("show")
        }
        if(Index > 1540) {
            ShadowCanvas.classList.remove("show")
         }
     }


    //  if(Index > 959) {
    //     ShadowCanvas.classList.add("show")
    //  }

    //  else {
    //     ShadowCanvas.classList.remove("show")
    //  }

    //  if(window.innerWidth <=500) {
    //     if(Index > 1610) {
    //         ShadowCanvas.classList.remove("show")
    //     }
    //  }
    //  else {
    //      if(Index > 1540) {
    //         ShadowCanvas.classList.remove("show")
    //      }
    //  }



     if(CurrentShadowIndex <=0) {
         CurrentShadowIndex = 0;
     }

     if (CurrentShadowIndex >= 908) {
         CurrentShadowIndex = 908;
     }



     var SetShadowImg = function (newIndex){
         ShadowCanvasContext.fillStyle = "#fff";
         ShadowCanvasContext.clearRect(0,0,ShadowCanvas.width , ShadowCanvas.height);
         ShadowCanvasContext.drawImage(ShadowImgTag[newIndex],0,0,ShadowCanvas.width,ShadowCanvas.height);
     }

     ShadowImgTag[0].onload = function() {
         // ShadowCanvasContext.fillStyle = "transparent";
         ShadowCanvasContext.clearRect(0,0,ShadowCanvas.width , ShadowCanvas.height);
         ShadowCanvasContext.drawImage(ShadowImgTag[CurrentShadowIndex],0,0,ShadowCanvas.width,ShadowCanvas.height)
     }

     
     SetShadowImg(CurrentShadowIndex)



 })