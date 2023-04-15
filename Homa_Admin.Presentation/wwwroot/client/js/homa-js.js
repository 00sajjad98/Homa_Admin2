const element = document.querySelector(".navbar-underline-wrapper");

const openHamburger = () => {
    const mainHeader = document.querySelector("header");
    const hamburgerBtn = document.querySelector(".hamburger-button");
    const clickTxt = document.querySelector(".click-text");
    mainHeader.classList.toggle("open");
    clickTxt.classList.add("show");
    setTimeout(() => {
        clickTxt.classList.remove("show");
    }, 1500);
};

// window.addEventListener("DOMContentLoaded", ()=> {
// })


const MoveToSec1 = () => {
    if (window.innerWidth <= 500) {
        window.scrollTo(0, 210)
    }
    else {
        window.scrollTo(0, 170)
    }
}

const MoveToSec2 = () => {
    if (window.innerWidth <= 500) {
        window.scrollTo(0, 9810)
    }
    else {
        window.scrollTo(0, 9610)
    }
}

const MoveToSec3 = () => {
    if (window.innerWidth <= 500) {
        window.scrollTo(0, 13910)
    }
    else {
        window.scrollTo(0, 13600)
    }
}

const MoveToSec4 = () => {
    if (window.innerWidth <= 380) {
        window.scrollTo(0, 16910)
    }
    else if (window.innerWidth <= 390) {
        window.scrollTo(0, 16550)
    }
    else if (window.innerWidth <= 415) {
        window.scrollTo(0, 16350)
    }
    else if (window.innerWidth <= 450) {
        window.scrollTo(0, 16250)
    }
    else if (window.innerWidth <= 470) {
        window.scrollTo(0, 16050)
    }
    else if (window.innerWidth <= 500) {
        window.scrollTo(0, 16010)
    }
    else if (window.innerWidth <= 590) {
        window.scrollTo(0, 15850)
    }
    else if (window.innerWidth <= 600) {
        window.scrollTo(0, 15810)
    }
    else if (window.innerWidth <= 700) {
        window.scrollTo(0, 15650)
    }
    else {
        window.scrollTo(0, 15410)
    }
}

const MoveToSec5 = () => {
    if (window.innerWidth <= 380) {
        window.scrollTo(0, 19980)
    }
    else if (window.innerWidth <= 500) {
        window.scrollTo(0, 19110)
    }
    else if (window.innerWidth <= 600) {
        window.scrollTo(0, 18751)
    }
    else {
        window.scrollTo(0, 18320)
    }
}

window.addEventListener("load", () => {
    const textBox = document.getElementById("mainText");
    const showMoreBtn = document.getElementById("mainText-show-more");
    
    console.log(textBox.clientHeight);
    if (textBox.clientHeight >= 180) {
        textBox.classList.remove("remove-shadow");
        showMoreBtn.style = `visibility: visible; opacity: 1`;
    }
    else {
        textBox.classList.add("remove-shadow");
        showMoreBtn.style = `visibility: hidden; opacity: 0`;
        // showMoreBtn.classList.remove("test")
    }

    



})

window.addEventListener("load", () => {
    const careerTextBox = document.getElementById("careerMainText");
    const careerShowMore = document.getElementById("careerShowMore");
    if (careerTextBox.clientHeight >= 180) {
        careerTextBox.classList.remove("remove-shadow");
        careerShowMore.style = `visibility: visible; opacity: 1`;
    }
    else {
        careerTextBox.classList.add("remove-shadow");
        careerShowMore.style = `visibility: hidden; opacity: 0`;
        // showMoreBtn.classList.remove("test")
    }   
})

window.addEventListener("load", () => {
    // window.scrollTo(0, 0);
    const mainHeader = document.querySelector(".main-header");
    if (mainHeader.classList.contains("open")) {
        mainHeader.classList.remove("open");
    }

    const sectionLinks = document.getElementsByClassName("indicator-navs");
    const brandingLinks = document.querySelectorAll(".step-navs");

    const activateNavs = function (e) {
        let currentIndicator = document.getElementsByClassName("active");
        currentIndicator[0].className = currentIndicator[0].className.replace(
            " active",
            ""
        );
        this.className += " active";
    };

    for (let i = 0; i < sectionLinks.length; i++) {
        sectionLinks[i].addEventListener("click", activateNavs);
    }

    const activateSteps = function (e) {
        let currentActiveStep = document.getElementsByClassName("active");
        currentActiveStep[0].className = currentActiveStep[0].className.replace(
            " active",
            ""
        );
        this.className += " active";
    };

    for (let i = 0; i < brandingLinks.length; i++) {
        brandingLinks[i].addEventListener("click", activateSteps);
    }




});




const showWholeTxt = (e) => {
    const textBox = document.getElementById("mainText");
    textBox.classList.toggle("show");
    textBox.classList.add("active");
    e.style = "display:none;";
};

function showMoreItems(e) {
    const itemsContainer = document.getElementById("items-container");
    itemsContainer.classList.toggle("show");
    e.style = "display: none";
}

window.addEventListener("scroll", () => {
    const basicPage = document.querySelector(".basic-section");
    const indicators = document.querySelector(".section-indicators");

    if (window.scrollY > 2) {
        basicPage.classList.add("fadeOutBasic");
        basicPage.classList.remove("fadeInBasic");
        indicators.classList.add("show");
    } else {
        basicPage.classList.remove("fadeOutBasic");
        basicPage.classList.add("fadeInBasic");
        indicators.classList.remove("show");
    }

});

var Index = parseInt(window.scrollY / 10);
var previousIndex = window.scrollY;

window.addEventListener("scroll", () => {
    var currentIndex = window.scrollY;
    const mainNavbar = document.querySelector(".main-navbar");
    const wholeWorksWrapper = document.querySelector(".whole-works-wrapper");

    if (previousIndex > currentIndex) {
        mainNavbar.classList.remove("go-fucking-top");
    } else {
        mainNavbar.classList.add("go-fucking-top");
    }


    if (wholeWorksWrapper) {
        if (previousIndex > currentIndex) {
            wholeWorksWrapper.style = `overflow: hidden`;
        } else {
            wholeWorksWrapper.style = `overflow: visible`;
        }
        previousIndex = currentIndex;
    }


    previousIndex = currentIndex;
});

var previousPhraseIndex = window.scrollY;

window.addEventListener("scroll", () => {
    var currentPharseIndex = window.scrollY;
    const wholeFinalPhraseWrapper = document.querySelector(".whole-phrases-wrapper");


    if (wholeFinalPhraseWrapper) {
        if (previousPhraseIndex > currentPharseIndex) {
            wholeFinalPhraseWrapper.style = `overflow: hidden`;
            console.log("if")
        } else {
            wholeFinalPhraseWrapper.style = `overflow: visible`;
            console.log("else")
        }
        previousPhraseIndex = currentPharseIndex;
        console.log("out")
    }
});

// Whole Words

const textArray = [
    "h",
    "o",
    "m",
    "a",
    "i",
    "s",
    "a",
    "r",
    "e",
    "a",
    "l",
    "a",
    "n",
    "d",
    "a",
    "m",
    "b",
    "i",
    "t",
    "i",
    "o",
    "u",
    "s",
    "b",
    "i",
    "r",
    "d",
    "s",
];

const textArray2 = [
    "a",
    "n",
    "d",
    "t",
    "h",
    "e",
    "s",
    "h",
    "a",
    "d",
    "o",
    "w",
    "o",
    "f",
    "h",
    "o",
    "m",
    "a",
    "i",
    "s",
    "a",
    "m",
    "y",
    "t",
    "h",
    "i",
    "f",
    "t",
    "h",
    "a",
    "t",
    "f",
    "a",
    "l",
    "l",
    "s",
    "o",
    "n",
    "s",
    "o",
    "m",
    "e",
    "o",
    "n",
    "e",
];

const textArray3 = [
    "i",
    "t",
    "r",
    "i",
    "s",
    "e",
    "s",
    "t",
    "o",
    "t",
    "h",
    "e",
    "t",
    "o",
    "p",
    "a",
    "n",
    "d",
    "s",
    "i",
    "t",
    "s",
    "a",
    "t",
    "t",
    "h",
    "e",
    "t",
    "h",
    "r",
    "o",
    "n",
    "e",
];
const textArray4 = [
    "a",
    "b",
    "r",
    "a",
    "n",
    "d",
    "r",
    "e",
    "p",
    "r",
    "e",
    "s",
    "e",
    "n",
    "t",
    "s",
    "a",
    "p",
    "r",
    "o",
    "m",
    "i",
    "s",
    "e",
];
const textArray5 = [
    "t",
    "o",
    "t",
    "h",
    "e",
    "c",
    "u",
    "s",
    "t",
    "o",
    "m",
    "e",
    "r",
    "s",
    "r",
    "e",
    "f",
    "l",
    "e",
    "c",
    "t",
    "i",
    "n",
    "g",
];
const textArray6 = [
    "t",
    "h",
    "e",
    "e",
    "x",
    "p",
    "e",
    "c",
    "t",
    "a",
    "t",
    "i",
    "o",
    "n",
    "t",
    "h",
    "e",
    "y",
    "c",
    "a",
    "n",
];
const textArray7 = [
    "h",
    "a",
    "v",
    "e",
    "f",
    "r",
    "o",
    "m",
    "t",
    "h",
    "e",
    "p",
    "r",
    "o",
    "d",
    "u",
    "c",
    "t",
    "s",
    "a",
    "n",
    "d",
];
const textArray8 = [
    "s",
    "e",
    "r",
    "v",
    "i",
    "c",
    "e",
    "s",
    "o",
    "f",
    "f",
    "e",
    "r",
    "e",
    "d",
    "a",
    "s",
    "w",
    "e",
    "l",
    "l",
    "a",
    "s",
];
const textArray9 = [
    "t",
    "h",
    "e",
    "o",
    "f",
    "f",
    "e",
    "r",
    "i",
    "n",
    "g",
    "d",
    "i",
    "f",
    "f",
    "e",
    "r",
    "e",
    "n",
    "c",
    "e",
];
const textArray10 = [
    "a",
    "m",
    "o",
    "n",
    "g",
    "s",
    "t",
    "t",
    "h",
    "e",
    "c",
    "o",
    "m",
    "p",
    "e",
    "t",
    "i",
    "t",
    "o",
    "r",
    "s",
    ".",
];
var increament = 0;
window.addEventListener("scroll", () => {
    // Words

    //   Navabr

    const mainNavbar = document.querySelector(".main-navbar");

    // Clients Line
    const beforeClinetsLine = document.querySelector(".before-clients-line");
    const afterClientsLine = document.querySelector(".after-clients-line");

    // Indicators
    const sectionLinks = document.getElementsByClassName("indicator-navs");

    // Sections
    const firstSection = document.querySelector(".first-section");
    const indicators = document.querySelector(".section-indicators");
    const indicatorsWrapper = document.querySelector(
        ".indicators-section-wrapper"
    );
    const secondSection = document.querySelector(".second-section");
    const thirdSection = document.querySelector(".third-section");
    const fourthSection = document.querySelector(".fourth-section");
    const fifthSection = document.querySelector(".fifth-section");
    const footerSection = document.querySelector(".main-footer");

    // Sentences
    const firstSentences = document.querySelector(".first-sentences");
    const secondSentences = document.querySelector(".second-sentences");
    const thirdSentences = document.querySelector(".third-sentences");

    // Work Containers

    const clientsWrapepr = document.querySelector(".clients-wrapper");
    const otherClientsLink = document.querySelector(".others-link");
    const otherClientsLinkWrapper = document.querySelector(".others-wrapper");
    const clientsArrow = document.querySelector(".client-arrow");
    // const wholeLastPhrases = document.querySelector(".whole-phrases-wrapper");
    const wholeLastPhrases = document.querySelector(".phrases-wrap-final");
    const mainFooter = document.querySelector(".scroll-page-footer");
    const worksContainer = document.querySelectorAll(".works-container");

    const worksHeader = document.querySelector(".work-section-header");
    const othersHeaderTxt = document.querySelector(".others-section-header");

    Index = parseInt((window.scrollY / 10).toString());

    const allFirstSpan = document.querySelectorAll(".first-text-span");
    const allSecondSpan = document.querySelectorAll(".second-text-span");
    const allThirdSpan = document.querySelectorAll(".third-text-span");
    const allFifthSpan = document.querySelectorAll(".fifth-text-span");

    // End All Sentences Text

    // Moving Direction Function

    const moveUpwards = (element, x, speed = 1, seconds = 0.3) => {
        // element.style.transform = `translateY(-${(Index - x) * speed}%)`;
        element.style = `transform :translateY(-${(Index - x) * speed}%);`;
        element.style.transition = `all ${seconds}s linear`;
    };

    const moveLeft = (element, x, transEl = "all") => {
        element.style.transform = `translate(-${Index - x}% , -50%)`;
        element.style.transition = `${transEl} 0.4s linear`;
    };

    const moveYaxis = (element, x) => {
        element.style.transform = `translateY(-${Index - x}%)`;
        element.style.transition = `all 0s ease-in-out`;
    };

    const moveFooter = (x) => {
        let footerPosition;
        footerSection.style.transform = `translateY(-${Index - x}%)`;
        footerPosition = footerSection.style.transform;
        if (footerPosition === `translateY(-100%)`) {
            return;
        }
    };

    // End Moving Direction Function

    console.log(Index);
    if (Index > 20) {
        firstSection.classList.add("fadeInPage");
        if (Index > 925) {
            firstSection.classList.remove("fadeInPage");
        } else {
            firstSection.classList.add("fadeInPage");
        }

        if (Index <= 20) {
            indicators.classList.remove("show");
        }

        if (Index < 50) {
            indicators.classList.remove("show");
        }

        if (Index > 20) {
        } else {
            indicators.classList.remove("show");
        }

        if (Index > 5) {
            indicators.classList.add("show");
            sectionLinks[0].classList.add("active");
        } else {
            indicators.classList.remove("show");
        }





        // First Sentence Appearance

        if (Index > 262) {
            firstSentences.classList.add("show");
        } else {
            firstSentences.classList.remove("show");
        }



        // Second Section

        if (Index > 960) {
            sectionLinks[0].classList.remove("active");
            sectionLinks[1].classList.add("active");
            secondSection.classList.add("show");
            worksHeader.style.left = `${(Index - 950) * 10 > 8 ? "8" : (Index - 950) * 10
                }%`;
            worksHeader.style.opacity = `${(Index - 950) / 20 < 0.53 ? "0" : (Index - 950) / 20
                }`;
            worksHeader.style.transition = `all 1s linear`;

        } else {
            worksHeader.style.left = `0%`;
            worksHeader.style.opacity = `0`;
            worksHeader.style.transition = `all 1s linear`;
            secondSection.classList.remove("show");
            sectionLinks[1].classList.remove("active");

        }


        if (Index > 1020) {
            worksContainer[0].classList.add("show");
        } else {
            worksContainer[0].classList.remove("show");
        }


        if (Index > 1100) {
            moveUpwards(worksHeader, 1100, 5, 1);
            moveUpwards(worksContainer[0], 1100, 5, 1);
        }

        else {
            worksContainer[0].style.transform = `translateY(0px)`;
            moveUpwards(worksHeader, Index, 5, 1);
            moveUpwards(worksContainer[0], Index, 5, 1);
        }

        if (Index > 1120) {
            // 1010

            // 1100 => 1084
            // 1060 => 1050
            // 1088 => 1077
            // recent one is 1120

            worksContainer[1].classList.add("show");
        } else {
            worksContainer[1].classList.remove("show");

        }

        if (Index > 1200) {
            moveUpwards(worksContainer[1], 1200, 5, 1);
        }

        else {
            moveUpwards(worksContainer[1], Index, 5, 1);
        }


        if (Index > 1220) {
            // 1160 => 1154
            // 1190 => 1164
            // 1217 => 1180
            // 1224 => 1198

            worksContainer[2].classList.add("show");
            // moveUpwards(worksContainer[2], 1110, 5, 1);
        } else {
            worksContainer[2].classList.remove("show");
            // moveUpwards(worksContainer[2], Index, 5, 1);
            worksContainer[2].style.transform = `translateY(0px)`;
        }


        if (Index > 1300) {
            moveUpwards(worksContainer[2], 1300, 5, 1);
        }

        else {
            moveUpwards(worksContainer[2], Index, 5, 1);
            worksContainer[2].style.transform = `translateY(0px)`;
        }



        if (Index > 1350) {
            // previous one was 1340
            // new one is set to 1380
            secondSection.classList.remove("show");
            thirdSection.classList.add("show");
            sectionLinks[2].classList.add("active");
            sectionLinks[1].classList.remove("active");
            othersHeaderTxt.style.left = `${(Index - 1340) * 10 > 8 ? "8" : (Index - 1340) * 10
                }%`;
            othersHeaderTxt.style.opacity = `${(Index - 1340) / 30 < 0.54 ? "0" : (Index - 1340) / 30
                }`;
            othersHeaderTxt.style.transition = `all 1s linear`;
        } else {
            thirdSection.classList.remove("show");
            sectionLinks[2].classList.remove("active");
            othersHeaderTxt.style.left = `0%`;
            othersHeaderTxt.style.opacity = `0`;
            othersHeaderTxt.style.transition = `all 1s linear`;
        }

        if (Index > 1390) {
            moveLeft(clientsWrapepr, 1390, "transform");
            beforeClinetsLine.style.width = `${(Index - 1390) >= 25 ? "25" : (Index - 1390)
                }%`;
            beforeClinetsLine.style.transition = `all 0.3s ease-in-out`;
        } else {
            moveLeft(clientsWrapepr, Index, "transform");
            beforeClinetsLine.style.width = `${Index - Index}%`;
        }


        if (Index > 1500) {
            otherClientsLink.classList.add("show");
            clientsArrow.classList.add("show");
            otherClientsLink.style.opacity = `${(Index - 1500) / 10}`;
            otherClientsLink.style.transform = `translate(${Index - 1500 >= 10 ? "10" : Index - 1500
                }% , -53%)`;

            otherClientsLinkWrapper.style = `z-index:${parseInt((Index - 1500) / 10)}`



            clientsArrow.style.opacity = `${(Index - 1500) / 10}`;
            // clientsArrow.style.transform = `translate(15% , ${
            //   (Index - 1500) >= 13 ? "13" : (Index - 1500)
            // }%)`;
            clientsArrow.style.transform = `translate(0% , ${(Index - 1500) >= 13 ? "13" : (Index - 1500)
                }%)`;
            clientsArrow.style.transition = `all 0.3s ease-in-out`;

            afterClientsLine.style.width = `${(Index - 1445) * 2 >= 83 ? "83" : (Index - 1445) * 2}%`;
        } else {
            otherClientsLink.classList.remove("show");
            afterClientsLine.style.width = `${Index - Index}%`;
            otherClientsLink.style.opacity = `0`;
            otherClientsLinkWrapper.style = `z-index:0`;
            // clientsArrow.style.transform = `translate(15% , ${
            //   Index - Index
            // }%)`;
            clientsArrow.style.transform = `translate(0% , ${Index - Index
                }%)`;
            clientsArrow.style.opacity = `0`;
            otherClientsLink.style.transform = `translate(0% , -53%)`;
            clientsArrow.style.transition = `all 0.3s ease-in-out`;
            clientsArrow.classList.remove("show");

            // otherClientsLink.classList.remove("show");
        }

        if (window.innerWidth <= 380) {
            if (Index > 1620) {
                otherClientsLink.classList.add("show");
                clientsArrow.classList.add("show");
                otherClientsLink.style.opacity = `${(Index - 1620) / 10}`;
                otherClientsLink.style.transform = `translate(${Index - 1620 >= 0 ? "-30" : Index - 1620
                    }% , -56%)`;
                afterClientsLine.style.width = `${(Index - 1450) / 2 >= 86 ? "86" : (Index - 1450) / 2}%`;
                // afterClientsLine.style.transition = `all 0.2s ease-in-out`;
                clientsArrow.style.opacity = `${(Index - 1620) / 10}`;
                clientsArrow.style.transform = `translateX(${Index - 1620 >= 13 ? "13" : Index - 1620
                    }%)`;
                clientsArrow.style.transition = `all 0.3s ease-in-out`;
                otherClientsLinkWrapper.style = `z-index:${parseInt((Index - 1620) / 100)}`
            } else {
                otherClientsLink.classList.remove("show");
                // afterClientsLine.style.transition = `all 0.2s ease-in-out`;
                clientsArrow.classList.remove("show");
                otherClientsLink.style.transform = `translate(0% , -56%)`;
                clientsArrow.style.opacity = `${(Index - Index) / 10}`;
                afterClientsLine.style.width = `${Index - Index}%`;
                otherClientsLinkWrapper.style = `z-index:0`
            }
        }

        else if (window.innerWidth <= 450) {
            if (Index > 1590) {
                otherClientsLink.classList.add("show");
                clientsArrow.classList.add("show");
                otherClientsLink.style.opacity = `${(Index - 1590) / 10}`;
                otherClientsLink.style.transform = `translate(${Index - 1590 >= 0 ? "-30" : Index - 1590
                    }% , -56%)`;
                afterClientsLine.style.width = `${(Index - 1420) / 2 >= 86 ? "86" : (Index - 1420) / 2}%`;
                // afterClientsLine.style.transition = `all 0.2s ease-in-out`;
                clientsArrow.style.opacity = `${(Index - 1590) / 10}`;
                clientsArrow.style.transform = `translateX(${Index - 1590 >= 13 ? "13" : Index - 1590
                    }%)`;
                clientsArrow.style.transition = `all 0.3s ease-in-out`;
                otherClientsLinkWrapper.style = `z-index:${parseInt((Index - 1590) / 100)}`
            } else {
                otherClientsLink.classList.remove("show");
                // afterClientsLine.style.transition = `all 0.2s ease-in-out`;
                clientsArrow.classList.remove("show");
                otherClientsLink.style.transform = `translate(0% , -56%)`;
                clientsArrow.style.opacity = `${(Index - Index) / 10}`;
                afterClientsLine.style.width = `${Index - Index}%`;
                otherClientsLinkWrapper.style = `z-index:0`
            }
        } else if (window.innerWidth <= 470) {
            if (Index > 1575) {
                otherClientsLink.classList.add("show");
                clientsArrow.classList.add("show");
                otherClientsLink.style.opacity = `${(Index - 1575) / 10}`;
                otherClientsLink.style.transform = `translate(${Index - 1575 >= 0 ? "-30" : Index - 1575
                    }% , -56%)`;
                afterClientsLine.style.width = `${(Index - 1400) / 2 >= 86 ? "86" : (Index - 1400) / 2}%`;
                // afterClientsLine.style.transition = `all 0.2s ease-in-out`;
                clientsArrow.style.opacity = `${(Index - 1575) / 10}`;
                clientsArrow.style.transform = `translateX(${Index - 1575 >= 13 ? "13" : Index - 1575
                    }%)`;
                clientsArrow.style.transition = `all 0.3s ease-in-out`;
                otherClientsLinkWrapper.style = `z-index:${parseInt((Index - 1575) / 100)}`

            } else {
                otherClientsLink.classList.remove("show");
                // afterClientsLine.style.transition = `all 0.2s ease-in-out`;
                clientsArrow.classList.remove("show");
                otherClientsLink.style.transform = `translate(0% , -56%)`;
                clientsArrow.style.opacity = `${(Index - Index) / 10}`;
                afterClientsLine.style.width = `${Index - Index}%`;
                otherClientsLinkWrapper.style = `z-index:0`
            }
        }
        else if (window.innerWidth <= 500) {
            if (Index > 1560) {
                otherClientsLink.classList.add("show");
                clientsArrow.classList.add("show");
                otherClientsLink.style.opacity = `${(Index - 1560) / 10}`;
                otherClientsLink.style.transform = `translate(${Index - 1560 >= 0 ? "-30" : Index - 1560
                    }% , -56%)`;
                afterClientsLine.style.width = `${(Index - 1400) / 2 >= 86 ? "86" : (Index - 1400) / 2}%`;
                // afterClientsLine.style.transition = `all 0.2s ease-in-out`;
                clientsArrow.style.opacity = `${(Index - 1560) / 10}`;
                clientsArrow.style.transform = `translateX(${Index - 1560 >= 13 ? "13" : Index - 1560
                    }%)`;
                clientsArrow.style.transition = `all 0.3s ease-in-out`;
                otherClientsLinkWrapper.style = `z-index:${parseInt((Index - 1560) / 100)}`
            } else {
                otherClientsLinkWrapper.style = `z-index:0`;
                otherClientsLink.classList.remove("show");
                // afterClientsLine.style.transition = `all 0.2s ease-in-out`;
                clientsArrow.classList.remove("show");
                otherClientsLink.style.transform = `translate(0% , -56%)`;
                clientsArrow.style.opacity = `${(Index - Index) / 10}`;
                afterClientsLine.style.width = `${Index - Index}%`;
            }
        }

        else if (window.innerWidth <= 600) {
            if (Index > 1545) {
                otherClientsLink.classList.add("show");
                clientsArrow.classList.add("show");
                otherClientsLink.style.opacity = `${(Index - 1545) / 10}`;
                otherClientsLink.style.transform = `translate(${Index - 1545 >= 0 ? "0" : Index - 1545
                    }% , -56%)`;
                afterClientsLine.style.width = `${(Index - 1400) / 2 >= 86 ? "86" : (Index - 1400) / 2}%`;
                // afterClientsLine.style.transition = `all 0.2s ease-in-out`;
                clientsArrow.style.opacity = `${(Index - 1545) / 10}`;
                clientsArrow.style.transform = `translateX(${Index - 1545 >= 13 ? "13" : Index - 1545
                    }%)`;
                clientsArrow.style.transition = `all 0.3s ease-in-out`;
                otherClientsLinkWrapper.style = `z-index:${parseInt((Index - 1545) / 100)}`

            } else {
                otherClientsLink.classList.remove("show");
                // afterClientsLine.style.transition = `all 0.2s ease-in-out`;
                clientsArrow.classList.remove("show");
                otherClientsLink.style.transform = `translate(0% , -56%)`;
                clientsArrow.style.opacity = `${(Index - Index) / 10}`;
                afterClientsLine.style.width = `${Index - Index}%`;
                otherClientsLinkWrapper.style = `z-index:0`;
            }
        }
        else if (window.innerWidth < 1300) {
            if (Index > 1520) {
                otherClientsLink.classList.add("show");
                clientsArrow.classList.add("show");
                otherClientsLink.style.opacity = `${(Index - 1520) / 10}`;
                otherClientsLink.style.transform = `translate(${Index - 1520 >= 10 ? "10" : Index - 1520
                    }% , -53%)`;

                otherClientsLinkWrapper.style = `z-index:${parseInt((Index - 1520) / 100)}`



                clientsArrow.style.opacity = `${(Index - 1520) / 10}`;
                // clientsArrow.style.transform = `translate(15% , ${
                //   (Index - 1520) >= 13 ? "13" : (Index - 1520)
                // }%)`;
                clientsArrow.style.transform = `translate(0% , ${(Index - 1520) >= 13 ? "13" : (Index - 1520)
                    }%)`;
                clientsArrow.style.transition = `all 0.3s ease-in-out`;

                afterClientsLine.style.width = `${(Index - 1470) * 2 >= 83 ? "83" : (Index - 1470) * 2}%`;
            } else {
                afterClientsLine.style.width = `${Index - Index}%`;
                otherClientsLink.style.opacity = `0`;
                otherClientsLinkWrapper.style = `z-index:0`;
                // clientsArrow.style.transform = `translate(15% , ${
                //   Index - Index
                // }%)`;
                clientsArrow.style.transform = `translate(0% , ${Index - Index
                    }%)`;
                clientsArrow.style.opacity = `0`;
                otherClientsLink.style.transform = `translate(0% , -53%)`;
                clientsArrow.style.transition = `all 0.3s ease-in-out`;
                clientsArrow.classList.remove("show");
                otherClientsLink.classList.remove("show");

                // otherClientsLink.classList.remove("show");
            }
        }
        if (window.innerWidth <= 380) {
            if (Index > 1685) {
                thirdSection.classList.remove("show");
                fourthSection.classList.add("show");
                // workShadow.classList.remove("show");
                sectionLinks[3].classList.add("active");
                sectionLinks[2].classList.remove("active");
            } else {
                fourthSection.classList.remove("show");
                sectionLinks[3].classList.remove("active");
            }
        } else if (window.innerWidth <= 390) {
            if (Index > 1650) {
                thirdSection.classList.remove("show");
                fourthSection.classList.add("show");
                // workShadow.classList.remove("show");
                sectionLinks[3].classList.add("active");
                sectionLinks[2].classList.remove("active");
            } else {
                fourthSection.classList.remove("show");
                sectionLinks[3].classList.remove("active");
            }
        }

        else if (window.innerWidth <= 415) {
            if (Index > 1630) {
                thirdSection.classList.remove("show");
                fourthSection.classList.add("show");
                // workShadow.classList.remove("show");
                sectionLinks[3].classList.add("active");
                sectionLinks[2].classList.remove("active");
            } else {
                fourthSection.classList.remove("show");
                sectionLinks[3].classList.remove("active");
            }

        } else if (window.innerWidth <= 450) {
            if (Index > 1620) {
                thirdSection.classList.remove("show");
                fourthSection.classList.add("show");
                // workShadow.classList.remove("show");
                sectionLinks[3].classList.add("active");
                sectionLinks[2].classList.remove("active");
            } else {
                fourthSection.classList.remove("show");
                sectionLinks[3].classList.remove("active");
            }

        }
        else if (window.innerWidth <= 470) {
            if (Index > 1600) {
                thirdSection.classList.remove("show");
                fourthSection.classList.add("show");
                // workShadow.classList.remove("show");
                sectionLinks[3].classList.add("active");
                sectionLinks[2].classList.remove("active");
            } else {
                fourthSection.classList.remove("show");
                sectionLinks[3].classList.remove("active");
            }

        }
        else if (window.innerWidth <= 500) {
            if (Index > 1595) {
                thirdSection.classList.remove("show");
                fourthSection.classList.add("show");
                // workShadow.classList.remove("show");
                sectionLinks[3].classList.add("active");
                sectionLinks[2].classList.remove("active");
            } else {
                fourthSection.classList.remove("show");
                sectionLinks[3].classList.remove("active");
            }
        }
        else if (window.innerWidth <= 590) {
            if (Index > 1580) {
                thirdSection.classList.remove("show");
                fourthSection.classList.add("show");
                // workShadow.classList.remove("show");
                sectionLinks[3].classList.add("active");
                sectionLinks[2].classList.remove("active");
            } else {
                fourthSection.classList.remove("show");
                sectionLinks[3].classList.remove("active");
            }

        } else if (window.innerWidth <= 600) {
            if (Index > 1575) {
                thirdSection.classList.remove("show");
                fourthSection.classList.add("show");
                // workShadow.classList.remove("show");
                sectionLinks[3].classList.add("active");
                sectionLinks[2].classList.remove("active");
            } else {
                fourthSection.classList.remove("show");
                sectionLinks[3].classList.remove("active");
            }

        } else if (window.innerWidth <= 700) {
            if (Index > 1560) {
                thirdSection.classList.remove("show");
                fourthSection.classList.add("show");
                // workShadow.classList.remove("show");
                sectionLinks[3].classList.add("active");
                sectionLinks[2].classList.remove("active");
            } else {
                fourthSection.classList.remove("show");
                sectionLinks[3].classList.remove("active");
            }
        }
        else {
            if (Index > 1540) {
                thirdSection.classList.remove("show");
                fourthSection.classList.add("show");
                // workShadow.classList.remove("show");
                sectionLinks[3].classList.add("active");
                sectionLinks[2].classList.remove("active");
            } else {
                fourthSection.classList.remove("show");
                sectionLinks[3].classList.remove("active");
            }
        }



        // New Method Of Showing Letters

        if (Index > 263) {
            allFirstSpan[0].classList.add("fadeInText");
            allFirstSpan[0].innerHTML = textArray[0];
        } else {
            allFirstSpan[0].classList.add("fadeInText");
            allFirstSpan[0].innerHTML = "";
        }

        if (Index > 267) {
            allFirstSpan[1].classList.add("fadeInText");
            allFirstSpan[1].innerHTML = textArray[1];
        } else {
            allFirstSpan[1].classList.remove("fadeInText");
            allFirstSpan[1].innerHTML = "";
        }

        if (Index > 271) {
            allFirstSpan[2].classList.add("fadeInText");
            allFirstSpan[2].innerHTML = textArray[2];
        } else {
            allFirstSpan[2].classList.remove("fadeInText");
            allFirstSpan[2].innerHTML = "";
        }

        if (Index > 275) {
            allFirstSpan[3].classList.add("fadeInText");
            allFirstSpan[3].innerHTML = textArray[3] + "&nbsp";
        } else {
            allFirstSpan[3].classList.remove("fadeInText");
            allFirstSpan[3].innerHTML = "";
        }

        if (Index > 279) {
            allFirstSpan[4].classList.add("fadeInText");
            allFirstSpan[4].innerHTML = textArray[4];
        } else {
            allFirstSpan[4].classList.remove("fadeInText");
            allFirstSpan[4].innerHTML = "";
        }

        if (Index > 283) {
            allFirstSpan[5].classList.add("fadeInText");
            allFirstSpan[5].innerHTML = textArray[5] + "&nbsp";
        } else {
            allFirstSpan[5].classList.remove("fadeInText");
            allFirstSpan[5].innerHTML = "";
        }

        if (Index > 287) {
            allFirstSpan[6].classList.add("fadeInText");
            allFirstSpan[6].innerHTML = textArray[6] + "&nbsp";
        } else {
            allFirstSpan[6].classList.remove("fadeInText");
            allFirstSpan[6].innerHTML = "";
        }

        if (Index > 291) {
            allFirstSpan[7].classList.add("fadeInText");
            allFirstSpan[7].innerHTML = textArray[7];
        } else {
            allFirstSpan[7].classList.remove("fadeInText");
            allFirstSpan[7].innerHTML = "";
        }

        if (Index > 295) {
            allFirstSpan[8].classList.add("fadeInText");
            allFirstSpan[8].innerHTML = textArray[8];
        } else {
            allFirstSpan[8].classList.remove("fadeInText");
            allFirstSpan[8].innerHTML = "";
        }

        if (Index > 299) {
            allFirstSpan[9].classList.add("fadeInText");
            allFirstSpan[9].innerHTML = textArray[9];
        } else {
            allFirstSpan[9].classList.remove("fadeInText");
            allFirstSpan[9].innerHTML = "";
        }

        if (Index > 303) {
            allFirstSpan[10].classList.add("fadeInText");
            allFirstSpan[10].innerHTML = textArray[10] + "&nbsp";
        } else {
            allFirstSpan[10].classList.remove("fadeInText");
            allFirstSpan[10].innerHTML = "";
        }

        if (Index > 307) {
            allFirstSpan[11].classList.add("fadeInText");
            allFirstSpan[11].innerHTML = textArray[11];
        } else {
            allFirstSpan[11].classList.remove("fadeInText");
            allFirstSpan[11].innerHTML = "";
        }

        if (Index > 311) {
            allFirstSpan[12].classList.add("fadeInText");
            allFirstSpan[12].innerHTML = textArray[12];
        } else {
            allFirstSpan[12].classList.remove("fadeInText");
            allFirstSpan[12].innerHTML = "";
        }

        if (Index > 315) {
            allFirstSpan[13].classList.add("fadeInText");
            allFirstSpan[13].innerHTML = textArray[13];
        } else {
            allFirstSpan[13].classList.remove("fadeInText");
            allFirstSpan[13].innerHTML = "";
        }

        if (Index > 319) {
            allFirstSpan[14].classList.add("fadeInText");
            allFirstSpan[14].innerHTML = textArray[14];
        } else {
            allFirstSpan[14].classList.remove("fadeInText");
            allFirstSpan[14].innerHTML = "";
        }

        if (Index > 323) {
            allFirstSpan[15].classList.add("fadeInText");
            allFirstSpan[15].innerHTML = textArray[15];
        } else {
            allFirstSpan[15].classList.remove("fadeInText");
            allFirstSpan[15].innerHTML = "";
        }

        if (Index > 327) {
            allFirstSpan[16].classList.add("fadeInText");
            allFirstSpan[16].innerHTML = textArray[16];
        } else {
            allFirstSpan[16].classList.remove("fadeInText");
            allFirstSpan[16].innerHTML = "";
        }

        if (Index > 331) {
            allFirstSpan[17].classList.add("fadeInText");
            allFirstSpan[17].innerHTML = textArray[17];
        } else {
            allFirstSpan[17].classList.remove("fadeInText");
            allFirstSpan[17].innerHTML = "";
        }

        if (Index > 335) {
            allFirstSpan[18].classList.add("fadeInText");
            allFirstSpan[18].innerHTML = textArray[18];
        } else {
            allFirstSpan[18].classList.remove("fadeInText");
            allFirstSpan[18].innerHTML = "";
        }

        if (Index > 339) {
            allFirstSpan[19].classList.add("fadeInText");
            allFirstSpan[19].innerHTML = textArray[19];
        } else {
            allFirstSpan[19].classList.remove("fadeInText");
            allFirstSpan[19].innerHTML = "";
        }

        if (Index > 343) {
            allFirstSpan[20].classList.add("fadeInText");
            allFirstSpan[20].innerHTML = textArray[20];
        } else {
            allFirstSpan[20].classList.remove("fadeInText");
            allFirstSpan[20].innerHTML = "";
        }

        if (Index > 347) {
            allFirstSpan[21].classList.add("fadeInText");
            allFirstSpan[21].innerHTML = textArray[21];
        } else {
            allFirstSpan[21].classList.remove("fadeInText");
            allFirstSpan[21].innerHTML = "";
        }

        if (Index > 351) {
            allFirstSpan[22].classList.add("fadeInText");
            allFirstSpan[22].innerHTML = textArray[22] + "&nbsp";
        } else {
            allFirstSpan[22].classList.remove("fadeInText");
            allFirstSpan[22].innerHTML = "";
        }

        if (Index > 355) {
            allFirstSpan[23].classList.add("fadeInText");
            allFirstSpan[23].innerHTML = textArray[23];
        } else {
            allFirstSpan[23].classList.remove("fadeInText");
            allFirstSpan[23].innerHTML = "";
        }

        if (Index > 359) {
            allFirstSpan[24].classList.add("fadeInText");
            allFirstSpan[24].innerHTML = textArray[24];
        } else {
            allFirstSpan[24].classList.remove("fadeInText");
            allFirstSpan[24].innerHTML = "";
        }

        if (Index > 363) {
            allFirstSpan[25].classList.add("fadeInText");
            allFirstSpan[25].innerHTML = textArray[25];
        } else {
            allFirstSpan[25].classList.remove("fadeInText");
            allFirstSpan[25].innerHTML = "";
        }

        if (Index > 367) {
            allFirstSpan[26].classList.add("fadeInText");
            allFirstSpan[26].innerHTML = textArray[26];
        } else {
            allFirstSpan[26].classList.remove("fadeInText");
            allFirstSpan[26].innerHTML = "";
        }

        if (Index > 371) {
            allFirstSpan[27].classList.add("fadeInText");
            allFirstSpan[27].innerHTML = textArray[27];
        } else {
            allFirstSpan[27].classList.remove("fadeInText");
            allFirstSpan[27].innerHTML = "";
        }

        if (Index > 375) {
            allFirstSpan[28].classList.add("fadeInText");
            allFirstSpan[28].innerHTML = ".";
        } else {
            allFirstSpan[28].classList.remove("fadeInText");
            allFirstSpan[28].innerHTML = "";
        }

        if (Index > 418) {
            firstSentences.classList.remove("show");
        }

        // End New Method Of Showing Letters

        // End First Sentence Appearance


        // Second Sentence

        if (Index > 440) {
            secondSentences.classList.add("show");
        } else {
            secondSentences.classList.remove("show");
        }
        if (Index > 654) {
            secondSentences.classList.remove("show");
        }


        // New Method


        if (Index > 441) {
            allSecondSpan[0].classList.add("fadeInText");
            allSecondSpan[0].innerHTML = textArray2[0];
        } else {
            allSecondSpan[0].classList.remove("fadeInText");
            allSecondSpan[0].innerHTML = "";
        }

        if (Index > 445) {
            allSecondSpan[1].classList.add("fadeInText");
            allSecondSpan[1].innerHTML = textArray2[1];
        } else {
            allSecondSpan[1].classList.remove("fadeInText");
            allSecondSpan[1].innerHTML = "";
        }

        if (Index > 449) {
            allSecondSpan[2].classList.add("fadeInText");
            allSecondSpan[2].innerHTML = textArray2[2] + "&nbsp";
        } else {
            allSecondSpan[2].classList.remove("fadeInText");
            allSecondSpan[2].innerHTML = "";
        }

        if (Index > 453) {
            allSecondSpan[3].classList.add("fadeInText");
            allSecondSpan[3].innerHTML = textArray2[3];
        } else {
            allSecondSpan[3].classList.remove("fadeInText");
            allSecondSpan[3].innerHTML = "";
        }

        if (Index > 457) {
            allSecondSpan[4].classList.add("fadeInText");
            allSecondSpan[4].innerHTML = textArray2[4];
        } else {
            allSecondSpan[4].classList.remove("fadeInText");
            allSecondSpan[4].innerHTML = "";
        }

        if (Index > 461) {
            allSecondSpan[5].classList.add("fadeInText");
            allSecondSpan[5].innerHTML = textArray2[5] + "&nbsp";
        } else {
            allSecondSpan[5].classList.remove("fadeInText");
            allSecondSpan[5].innerHTML = "";
        }

        if (Index > 465) {
            allSecondSpan[6].classList.add("fadeInText");
            allSecondSpan[6].innerHTML = textArray2[6];
        } else {
            allSecondSpan[6].classList.remove("fadeInText");
            allSecondSpan[6].innerHTML = "";
        }

        if (Index > 469) {
            allSecondSpan[7].classList.add("fadeInText");
            allSecondSpan[7].innerHTML = textArray2[7];
        } else {
            allSecondSpan[7].classList.remove("fadeInText");
            allSecondSpan[7].innerHTML = "";
        }

        if (Index > 473) {
            allSecondSpan[8].classList.add("fadeInText");
            allSecondSpan[8].innerHTML = textArray2[8];
        } else {
            allSecondSpan[8].classList.remove("fadeInText");
            allSecondSpan[8].innerHTML = "";
        }

        if (Index > 477) {
            allSecondSpan[9].classList.add("fadeInText");
            allSecondSpan[9].innerHTML = textArray2[9];
        } else {
            allSecondSpan[9].classList.remove("fadeInText");
            allSecondSpan[9].innerHTML = "";
        }

        if (Index > 481) {
            allSecondSpan[10].classList.add("fadeInText");
            allSecondSpan[10].innerHTML = textArray2[10];
        } else {
            allSecondSpan[10].classList.remove("fadeInText");
            allSecondSpan[10].innerHTML = "";
        }

        if (Index > 485) {
            allSecondSpan[11].classList.add("fadeInText");
            allSecondSpan[11].innerHTML = textArray2[11] + "&nbsp";
        } else {
            allSecondSpan[11].classList.remove("fadeInText");
            allSecondSpan[11].innerHTML = "";
        }

        if (Index > 489) {
            allSecondSpan[12].classList.add("fadeInText");
            allSecondSpan[12].innerHTML = textArray2[12];
        } else {
            allSecondSpan[12].classList.remove("fadeInText");
            allSecondSpan[12].innerHTML = "";
        }

        if (Index > 493) {
            allSecondSpan[13].classList.add("fadeInText");
            allSecondSpan[13].innerHTML = textArray2[13] + "&nbsp";
        } else {
            allSecondSpan[13].classList.remove("fadeInText");
            allSecondSpan[13].innerHTML = "";
        }

        if (Index > 497) {
            allSecondSpan[14].classList.add("fadeInText");
            allSecondSpan[14].innerHTML = textArray2[14];
        } else {
            allSecondSpan[14].classList.remove("fadeInText");
            allSecondSpan[14].innerHTML = "";
        }

        if (Index > 501) {
            allSecondSpan[15].classList.add("fadeInText");
            allSecondSpan[15].innerHTML = textArray2[15];
        } else {
            allSecondSpan[15].classList.remove("fadeInText");
            allSecondSpan[15].innerHTML = "";
        }

        if (Index > 505) {
            allSecondSpan[16].classList.add("fadeInText");
            allSecondSpan[16].innerHTML = textArray2[16];
        } else {
            allSecondSpan[16].classList.remove("fadeInText");
            allSecondSpan[16].innerHTML = "";
        }

        if (Index > 509) {
            allSecondSpan[17].classList.add("fadeInText");
            allSecondSpan[17].innerHTML = textArray2[17] + "&nbsp";
        } else {
            allSecondSpan[17].classList.remove("fadeInText");
            allSecondSpan[17].innerHTML = "";
        }

        if (Index > 513) {
            allSecondSpan[18].classList.add("fadeInText");
            allSecondSpan[18].innerHTML = textArray2[18];
        } else {
            allSecondSpan[18].classList.remove("fadeInText");
            allSecondSpan[18].innerHTML = "";
        }

        if (Index > 517) {
            allSecondSpan[19].classList.add("fadeInText");
            allSecondSpan[19].innerHTML = textArray2[19] + "&nbsp";
        } else {
            allSecondSpan[19].classList.remove("fadeInText");
            allSecondSpan[19].innerHTML = "";
        }

        if (Index > 521) {
            allSecondSpan[20].classList.add("fadeInText");
            allSecondSpan[20].innerHTML = textArray2[20] + "&nbsp";
        } else {
            allSecondSpan[20].classList.remove("fadeInText");
            allSecondSpan[20].innerHTML = "";
        }

        if (Index > 525) {
            allSecondSpan[21].classList.add("fadeInText");
            allSecondSpan[21].innerHTML = textArray2[21];
        } else {
            allSecondSpan[21].classList.remove("fadeInText");
            allSecondSpan[21].innerHTML = "";
        }

        if (Index > 529) {
            allSecondSpan[22].classList.add("fadeInText");
            allSecondSpan[22].innerHTML = textArray2[22];
        } else {
            allSecondSpan[22].classList.remove("fadeInText");
            allSecondSpan[22].innerHTML = "";
        }

        if (Index > 533) {
            allSecondSpan[23].classList.add("fadeInText");
            allSecondSpan[23].innerHTML = textArray2[23];
        } else {
            allSecondSpan[23].classList.remove("fadeInText");
            allSecondSpan[23].innerHTML = "";
        }

        if (Index > 537) {
            allSecondSpan[24].classList.add("fadeInText");
            allSecondSpan[24].innerHTML = textArray2[24];
        } else {
            allSecondSpan[24].classList.remove("fadeInText");
            allSecondSpan[24].innerHTML = "";
        }

        if (Index > 541) {
            allSecondSpan[25].classList.add("fadeInText");
            allSecondSpan[25].innerHTML = textArray2[25];
        } else {
            allSecondSpan[25].classList.remove("fadeInText");
            allSecondSpan[25].innerHTML = "";
        }

        if (Index > 545) {
            allSecondSpan[26].classList.add("fadeInText");
            allSecondSpan[26].innerHTML = textArray2[26] + "&nbsp";
        } else {
            allSecondSpan[26].classList.remove("fadeInText");
            allSecondSpan[26].innerHTML = "";
        }

        if (Index > 549) {
            allSecondSpan[27].classList.add("fadeInText");
            allSecondSpan[27].innerHTML = textArray2[27];
        } else {
            allSecondSpan[27].classList.remove("fadeInText");
            allSecondSpan[27].innerHTML = "";
        }

        if (Index > 553) {
            allSecondSpan[28].classList.add("fadeInText");
            allSecondSpan[28].innerHTML = textArray2[28];
        } else {
            allSecondSpan[28].classList.remove("fadeInText");
            allSecondSpan[28].innerHTML = "";
        }

        if (Index > 557) {
            allSecondSpan[29].classList.add("fadeInText");
            allSecondSpan[29].innerHTML = textArray2[29];
        } else {
            allSecondSpan[29].classList.remove("fadeInText");
            allSecondSpan[29].innerHTML = "";
        }

        if (Index > 561) {
            allSecondSpan[30].classList.add("fadeInText");
            allSecondSpan[30].innerHTML = textArray2[30] + "&nbsp";
        } else {
            allSecondSpan[30].classList.remove("fadeInText");
            allSecondSpan[30].innerHTML = "";
        }

        if (Index > 565) {
            allSecondSpan[31].classList.add("fadeInText");
            allSecondSpan[31].innerHTML = textArray2[31];
        } else {
            allSecondSpan[31].classList.remove("fadeInText");
            allSecondSpan[31].innerHTML = "";
        }

        if (Index > 569) {
            allSecondSpan[32].classList.add("fadeInText");
            allSecondSpan[32].innerHTML = textArray2[32];
        } else {
            allSecondSpan[32].classList.remove("fadeInText");
            allSecondSpan[32].innerHTML = "";
        }

        if (Index > 571) {
            allSecondSpan[33].classList.add("fadeInText");
            allSecondSpan[33].innerHTML = textArray2[33];
        } else {
            allSecondSpan[33].classList.remove("fadeInText");
            allSecondSpan[33].innerHTML = "";
        }

        if (Index > 575) {
            allSecondSpan[34].classList.add("fadeInText");
            allSecondSpan[34].innerHTML = textArray2[34];
        } else {
            allSecondSpan[34].classList.remove("fadeInText");
            allSecondSpan[34].innerHTML = "";
        }

        if (Index > 579) {
            allSecondSpan[35].classList.add("fadeInText");
            allSecondSpan[35].innerHTML = textArray2[35] + "&nbsp";
        } else {
            allSecondSpan[35].classList.remove("fadeInText");
            allSecondSpan[35].innerHTML = "";
        }

        if (Index > 583) {
            allSecondSpan[36].classList.add("fadeInText");
            allSecondSpan[36].innerHTML = textArray2[36];
        } else {
            allSecondSpan[36].classList.remove("fadeInText");
            allSecondSpan[36].innerHTML = "";
        }

        if (Index > 587) {
            allSecondSpan[37].classList.add("fadeInText");
            allSecondSpan[37].innerHTML = textArray2[37] + "&nbsp";
        } else {
            allSecondSpan[37].classList.remove("fadeInText");
            allSecondSpan[37].innerHTML = "";
        }

        if (Index > 591) {
            allSecondSpan[38].classList.add("fadeInText");
            allSecondSpan[38].innerHTML = textArray2[38];
        } else {
            allSecondSpan[38].classList.remove("fadeInText");
            allSecondSpan[38].innerHTML = "";
        }

        if (Index > 595) {
            allSecondSpan[39].classList.add("fadeInText");
            allSecondSpan[39].innerHTML = textArray2[39];
        } else {
            allSecondSpan[39].classList.remove("fadeInText");
            allSecondSpan[39].innerHTML = "";
        }

        if (Index > 599) {
            allSecondSpan[40].classList.add("fadeInText");
            allSecondSpan[40].innerHTML = textArray2[40];
        } else {
            allSecondSpan[40].classList.remove("fadeInText");
            allSecondSpan[40].innerHTML = "";
        }

        if (Index > 603) {
            allSecondSpan[41].classList.add("fadeInText");
            allSecondSpan[41].innerHTML = textArray2[41];
        } else {
            allSecondSpan[41].classList.remove("fadeInText");
            allSecondSpan[41].innerHTML = "";
        }

        if (Index > 607) {
            allSecondSpan[42].classList.add("fadeInText");
            allSecondSpan[42].innerHTML = textArray2[42];
        } else {
            allSecondSpan[42].classList.remove("fadeInText");
            allSecondSpan[42].innerHTML = "";
        }

        if (Index > 611) {
            allSecondSpan[43].classList.add("fadeInText");
            allSecondSpan[43].innerHTML = textArray2[43];
        } else {
            allSecondSpan[43].classList.remove("fadeInText");
            allSecondSpan[43].innerHTML = "";
        }

        if (Index > 615) {
            allSecondSpan[44].classList.add("fadeInText");
            allSecondSpan[44].innerHTML = textArray2[44];
        } else {
            allSecondSpan[44].classList.remove("fadeInText");
            allSecondSpan[44].innerHTML = "";
        }

        if (Index > 619) {
            allSecondSpan[45].classList.add("fadeInText");
            allSecondSpan[45].innerHTML = ", &nbsp";
        } else {
            allSecondSpan[45].classList.remove("fadeInText");
            allSecondSpan[45].innerHTML = "";
        }

        if (Index > 623) {
            allSecondSpan[46].classList.add("fadeInText");
            allSecondSpan[46].innerHTML = ".";
        } else {
            allSecondSpan[46].classList.remove("fadeInText");
            allSecondSpan[46].innerHTML = "";
        }

        if (Index > 627) {
            allSecondSpan[47].classList.add("fadeInText");
            allSecondSpan[47].innerHTML = ".";
        } else {
            allSecondSpan[47].classList.remove("fadeInText");
            allSecondSpan[47].innerHTML = "";
        }

        if (Index > 631) {
            allSecondSpan[47].classList.add("fadeInText");
            allSecondSpan[47].innerHTML = ".";
        } else {
            allSecondSpan[47].classList.remove("fadeInText");
            allSecondSpan[47].innerHTML = "";
        }

        if (Index > 635) {
            allSecondSpan[48].classList.add("fadeInText");
            allSecondSpan[48].innerHTML = ".";
        } else {
            allSecondSpan[48].classList.remove("fadeInText");
            allSecondSpan[48].innerHTML = "";
        }

        // End New Method

        // End Second Sentence

        // Third Sentence

        if (Index > 700) {
            thirdSentences.classList.add("show");
        } else {
            thirdSentences.classList.remove("show");
        }
        if (Index > 900) {
            thirdSentences.classList.remove("show");
        }
        if (Index > 704) {
            allThirdSpan[0].classList.add("fadeInText");
            allThirdSpan[0].innerHTML = textArray3[0];
        } else {
            allThirdSpan[0].classList.remove("fadeInText");
            allThirdSpan[0].innerHTML = "";
        }

        if (Index > 708) {
            allThirdSpan[1].classList.add("fadeInText");
            allThirdSpan[1].innerHTML = textArray3[1] + "&nbsp";
        } else {
            allThirdSpan[1].classList.remove("fadeInText");
            allThirdSpan[1].innerHTML = "";
        }

        if (Index > 712) {
            allThirdSpan[2].classList.add("fadeInText");
            allThirdSpan[2].innerHTML = textArray3[2];
        } else {
            allThirdSpan[2].classList.remove("fadeInText");
            allThirdSpan[2].innerHTML = "";
        }

        if (Index > 716) {
            allThirdSpan[3].classList.add("fadeInText");
            allThirdSpan[3].innerHTML = textArray3[3];
        } else {
            allThirdSpan[3].classList.remove("fadeInText");
            allThirdSpan[3].innerHTML = "";
        }

        if (Index > 720) {
            allThirdSpan[4].classList.add("fadeInText");
            allThirdSpan[4].innerHTML = textArray3[4];
        } else {
            allThirdSpan[4].classList.remove("fadeInText");
            allThirdSpan[4].innerHTML = "";
        }

        if (Index > 724) {
            allThirdSpan[5].classList.add("fadeInText");
            allThirdSpan[5].innerHTML = textArray3[5];
        } else {
            allThirdSpan[5].classList.remove("fadeInText");
            allThirdSpan[5].innerHTML = "";
        }

        if (Index > 728) {
            allThirdSpan[6].classList.add("fadeInText");
            allThirdSpan[6].innerHTML = textArray3[6] + "&nbsp";
        } else {
            allThirdSpan[6].classList.remove("fadeInText");
            allThirdSpan[6].innerHTML = "";
        }

        if (Index > 732) {
            allThirdSpan[7].classList.add("fadeInText");
            allThirdSpan[7].innerHTML = textArray3[7];
        } else {
            allThirdSpan[7].classList.remove("fadeInText");
            allThirdSpan[7].innerHTML = "";
        }

        if (Index > 736) {
            allThirdSpan[8].classList.add("fadeInText");
            allThirdSpan[8].innerHTML = textArray3[8] + "&nbsp";
        } else {
            allThirdSpan[8].classList.remove("fadeInText");
            allThirdSpan[8].innerHTML = "";
        }

        if (Index > 740) {
            allThirdSpan[9].classList.add("fadeInText");
            allThirdSpan[9].innerHTML = textArray3[9];
        } else {
            allThirdSpan[9].classList.remove("fadeInText");
            allThirdSpan[9].innerHTML = "";
        }

        if (Index > 744) {
            allThirdSpan[10].classList.add("fadeInText");
            allThirdSpan[10].innerHTML = textArray3[10];
        } else {
            allThirdSpan[10].classList.remove("fadeInText");
            allThirdSpan[10].innerHTML = "";
        }

        if (Index > 748) {
            allThirdSpan[11].classList.add("fadeInText");
            allThirdSpan[11].innerHTML = textArray3[11] + "&nbsp";
        } else {
            allThirdSpan[11].classList.remove("fadeInText");
            allThirdSpan[11].innerHTML = "";
        }

        if (Index > 752) {
            allThirdSpan[12].classList.add("fadeInText");
            allThirdSpan[12].innerHTML = textArray3[12];
        } else {
            allThirdSpan[12].classList.remove("fadeInText");
            allThirdSpan[12].innerHTML = "";
        }

        if (Index > 756) {
            allThirdSpan[13].classList.add("fadeInText");
            allThirdSpan[13].innerHTML = textArray3[13];
        } else {
            allThirdSpan[13].classList.remove("fadeInText");
            allThirdSpan[13].innerHTML = "";
        }

        if (Index > 760) {
            allThirdSpan[14].classList.add("fadeInText");
            allThirdSpan[14].innerHTML = textArray3[14] + "&nbsp";
        } else {
            allThirdSpan[14].classList.remove("fadeInText");
            allThirdSpan[14].innerHTML = "";
        }

        if (Index > 764) {
            allThirdSpan[15].classList.add("fadeInText");
            allThirdSpan[15].innerHTML = textArray3[15];
        } else {
            allThirdSpan[15].classList.remove("fadeInText");
            allThirdSpan[15].innerHTML = "";
        }

        if (Index > 768) {
            allThirdSpan[16].classList.add("fadeInText");
            allThirdSpan[16].innerHTML = textArray3[16];
        } else {
            allThirdSpan[16].classList.remove("fadeInText");
            allThirdSpan[16].innerHTML = "";
        }

        if (Index > 772) {
            allThirdSpan[17].classList.add("fadeInText");
            allThirdSpan[17].innerHTML = textArray3[17];
        } else {
            allThirdSpan[17].classList.remove("fadeInText");
            allThirdSpan[17].innerHTML = "";
        }

        if (Index > 776) {
            allThirdSpan[18].classList.add("fadeInText");
            allThirdSpan[18].innerHTML = textArray3[18];
        } else {
            allThirdSpan[18].classList.remove("fadeInText");
            allThirdSpan[18].innerHTML = "";
        }

        if (Index > 780) {
            allThirdSpan[19].classList.add("fadeInText");
            allThirdSpan[19].innerHTML = textArray3[19];
        } else {
            allThirdSpan[19].classList.remove("fadeInText");
            allThirdSpan[19].innerHTML = "";
        }

        if (Index > 784) {
            allThirdSpan[20].classList.add("fadeInText");
            allThirdSpan[20].innerHTML = textArray3[20];
        } else {
            allThirdSpan[20].classList.remove("fadeInText");
            allThirdSpan[20].innerHTML = "";
        }

        if (Index > 788) {
            allThirdSpan[21].classList.add("fadeInText");
            allThirdSpan[21].innerHTML = textArray3[21] + "&nbsp";
        } else {
            allThirdSpan[21].classList.remove("fadeInText");
            allThirdSpan[21].innerHTML = "";
        }

        if (Index > 792) {
            allThirdSpan[22].classList.add("fadeInText");
            allThirdSpan[22].innerHTML = textArray3[22];
        } else {
            allThirdSpan[22].classList.remove("fadeInText");
            allThirdSpan[22].innerHTML = "";
        }

        if (Index > 796) {
            allThirdSpan[23].classList.add("fadeInText");
            allThirdSpan[23].innerHTML = textArray3[23] + "&nbsp";
        } else {
            allThirdSpan[23].classList.remove("fadeInText");
            allThirdSpan[23].innerHTML = "";
        }

        if (Index > 800) {
            allThirdSpan[24].classList.add("fadeInText");
            allThirdSpan[24].innerHTML = textArray3[24];
        } else {
            allThirdSpan[24].classList.remove("fadeInText");
            allThirdSpan[24].innerHTML = "";
        }

        if (Index > 804) {
            allThirdSpan[25].classList.add("fadeInText");
            allThirdSpan[25].innerHTML = textArray3[25];
        } else {
            allThirdSpan[25].classList.remove("fadeInText");
            allThirdSpan[25].innerHTML = "";
        }

        if (Index > 808) {
            allThirdSpan[26].classList.add("fadeInText");
            allThirdSpan[26].innerHTML = textArray3[26] + "&nbsp";
        } else {
            allThirdSpan[26].classList.remove("fadeInText");
            allThirdSpan[26].innerHTML = "";
        }

        if (Index > 812) {
            allThirdSpan[27].classList.add("fadeInText");
            allThirdSpan[27].innerHTML = textArray3[27];
        } else {
            allThirdSpan[27].classList.remove("fadeInText");
            allThirdSpan[27].innerHTML = "";
        }

        if (Index > 816) {
            allThirdSpan[28].classList.add("fadeInText");
            allThirdSpan[28].innerHTML = textArray3[28];
        } else {
            allThirdSpan[28].classList.remove("fadeInText");
            allThirdSpan[28].innerHTML = "";
        }

        if (Index > 820) {
            allThirdSpan[29].classList.add("fadeInText");
            allThirdSpan[29].innerHTML = textArray3[29];
        } else {
            allThirdSpan[29].classList.remove("fadeInText");
            allThirdSpan[29].innerHTML = "";
        }

        if (Index > 824) {
            allThirdSpan[30].classList.add("fadeInText");
            allThirdSpan[30].innerHTML = textArray3[30];
        } else {
            allThirdSpan[30].classList.remove("fadeInText");
            allThirdSpan[30].innerHTML = "";
        }

        if (Index > 828) {
            allThirdSpan[31].classList.add("fadeInText");
            allThirdSpan[31].innerHTML = textArray3[31];
        } else {
            allThirdSpan[31].classList.remove("fadeInText");
            allThirdSpan[31].innerHTML = "";
        }

        if (Index > 830) {
            allThirdSpan[32].classList.add("fadeInText");
            allThirdSpan[32].innerHTML = textArray3[32];
        } else {
            allThirdSpan[32].classList.remove("fadeInText");
            allThirdSpan[32].innerHTML = "";
        }

        if (Index > 834) {
            allThirdSpan[33].classList.add("fadeInText");
            allThirdSpan[33].innerHTML = ".";
        } else {
            allThirdSpan[33].classList.remove("fadeInText");
            allThirdSpan[33].innerHTML = "";
        }


        // End New Method

        // End Third Sentence

        // if

        increament = 0;

        if (window.innerWidth <= 380) {
            increament = 165;
            if (Index > 1995) {
                fourthSection.classList.remove("show");
                fifthSection.classList.add("show");
                sectionLinks[4].classList.add("active");
                sectionLinks[3].classList.remove("active");
            }
            else {
                fifthSection.classList.remove("show");
                sectionLinks[4].classList.remove("active");
            }
        }

        else if (window.innerWidth <= 500) {
            increament = 80;
            if (Index > 1910) {
                fourthSection.classList.remove("show");
                fifthSection.classList.add("show");
                sectionLinks[4].classList.add("active");
                sectionLinks[3].classList.remove("active");
            }
            else {
                fifthSection.classList.remove("show");
                sectionLinks[4].classList.remove("active");
            }
        }
        else if (window.innerWidth <= 600) {
            increament = 40;
            if (Index > 1870) {
                fourthSection.classList.remove("show");
                fifthSection.classList.add("show");
                sectionLinks[4].classList.add("active");
                sectionLinks[3].classList.remove("active");
            }
            else {
                fifthSection.classList.remove("show");
                sectionLinks[4].classList.remove("active");
            }
            // }else if(window.innerWidth <= 1700) {
            //   if(Index > 1850) {
            //     fourthSection.classList.remove("show");
            //     fifthSection.classList.add("show");
            //     sectionLinks[4].classList.add("active");
            //     sectionLinks[3].classList.remove("active");
            //   }
            //   else {
            //     fifthSection.classList.remove("show");
            //     sectionLinks[4].classList.remove("active");
            //   }
        } else {
            if (Index > 1828) {
                fourthSection.classList.remove("show");
                fifthSection.classList.add("show");
                sectionLinks[4].classList.add("active");
                sectionLinks[3].classList.remove("active");
            } else {
                fifthSection.classList.remove("show");
                sectionLinks[4].classList.remove("active");
            }
            increament = 0;
        }

        if (Index > (1830 + increament)) {
            allFifthSpan[0].classList.add("fadeInText");
            allFifthSpan[0].innerHTML = textArray4[0] + "&nbsp";
        } else {
            allFifthSpan[0].classList.remove("fadeInText");
            allFifthSpan[0].innerHtml = "";
        }

        if (Index > (1834 + increament)) {
            allFifthSpan[1].classList.add("fadeInText");
            allFifthSpan[1].innerHTML = textArray4[1];
        } else {
            allFifthSpan[1].classList.remove("fadeInText");
            allFifthSpan[1].innerHtml = "";
        }

        if (Index > (1838 + increament)) {
            allFifthSpan[2].classList.add("fadeInText");
            allFifthSpan[2].innerHTML = textArray4[2];
        } else {
            allFifthSpan[2].classList.remove("fadeInText");
            allFifthSpan[2].innerHtml = "";
        }

        if (Index > (1842 + increament)) {
            allFifthSpan[3].classList.add("fadeInText");
            allFifthSpan[3].innerHTML = textArray4[3];
        } else {
            allFifthSpan[3].classList.remove("fadeInText");
            allFifthSpan[3].innerHtml = "";
        }

        if (Index > (1846 + increament)) {
            allFifthSpan[4].classList.add("fadeInText");
            allFifthSpan[4].innerHTML = textArray4[4];
        } else {
            allFifthSpan[4].classList.remove("fadeInText");
            allFifthSpan[4].innerHtml = "";
        }

        if (Index > (1850 + increament)) {
            allFifthSpan[5].classList.add("fadeInText");
            allFifthSpan[5].innerHTML = textArray4[5] + "&nbsp";
        } else {
            allFifthSpan[5].classList.remove("fadeInText");
            allFifthSpan[5].innerHtml = "";
        }

        if (Index > (1854 + increament)) {
            allFifthSpan[6].classList.add("fadeInText");
            allFifthSpan[6].innerHTML = textArray4[6];
        } else {
            allFifthSpan[6].classList.remove("fadeInText");
            allFifthSpan[6].innerHtml = "";
        }

        if (Index > (1858 + increament)) {
            allFifthSpan[7].classList.add("fadeInText");
            allFifthSpan[7].innerHTML = textArray4[7];
        } else {
            allFifthSpan[7].classList.remove("fadeInText");
            allFifthSpan[7].innerHtml = "";
        }

        if (Index > (1862 + increament)) {
            allFifthSpan[8].classList.add("fadeInText");
            allFifthSpan[8].innerHTML = textArray4[8];
        } else {
            allFifthSpan[8].classList.remove("fadeInText");
            allFifthSpan[8].innerHtml = "";
        }

        if (Index > (1866 + increament)) {
            allFifthSpan[9].classList.add("fadeInText");
            allFifthSpan[9].innerHTML = textArray4[9];
        } else {
            allFifthSpan[9].classList.remove("fadeInText");
            allFifthSpan[9].innerHtml = "";
        }

        if (Index > (1870 + increament)) {
            allFifthSpan[10].classList.add("fadeInText");
            allFifthSpan[10].innerHTML = textArray4[10];
        } else {
            allFifthSpan[10].classList.remove("fadeInText");
            allFifthSpan[10].innerHtml = "";
        }

        if (Index > (1874 + increament)) {
            allFifthSpan[11].classList.add("fadeInText");
            allFifthSpan[11].innerHTML = textArray4[11];
        } else {
            allFifthSpan[11].classList.remove("fadeInText");
            allFifthSpan[11].innerHtml = "";
        }

        if (Index > (1878 + increament)) {
            allFifthSpan[12].classList.add("fadeInText");
            allFifthSpan[12].innerHTML = textArray4[12];
        } else {
            allFifthSpan[12].classList.remove("fadeInText");
            allFifthSpan[12].innerHtml = "";
        }

        if (Index > (1882 + increament)) {
            allFifthSpan[13].classList.add("fadeInText");
            allFifthSpan[13].innerHTML = textArray4[13];
        } else {
            allFifthSpan[13].classList.remove("fadeInText");
            allFifthSpan[13].innerHtml = "";
        }

        if (Index > (1886 + increament)) {
            allFifthSpan[14].classList.add("fadeInText");
            allFifthSpan[14].innerHTML = textArray4[14];
        } else {
            allFifthSpan[14].classList.remove("fadeInText");
            allFifthSpan[14].innerHtml = "";
        }

        if (Index > (1890 + increament)) {
            allFifthSpan[15].classList.add("fadeInText");
            allFifthSpan[15].innerHTML = textArray4[15] + "&nbsp";
        } else {
            allFifthSpan[15].classList.remove("fadeInText");
            allFifthSpan[15].innerHtml = "";
        }

        if (Index > (1894 + increament)) {
            allFifthSpan[16].classList.add("fadeInText");
            allFifthSpan[16].innerHTML = textArray4[16] + "&nbsp";
        } else {
            allFifthSpan[16].classList.remove("fadeInText");
            allFifthSpan[16].innerHtml = "";
        }

        if (Index > (1898 + increament)) {
            allFifthSpan[17].classList.add("fadeInText");
            allFifthSpan[17].innerHTML = textArray4[17];
        } else {
            allFifthSpan[17].classList.remove("fadeInText");
            allFifthSpan[17].innerHtml = "";
        }

        if (Index > (1902 + increament)) {
            allFifthSpan[18].classList.add("fadeInText");
            allFifthSpan[18].innerHTML = textArray4[18];
        } else {
            allFifthSpan[18].classList.remove("fadeInText");
            allFifthSpan[18].innerHtml = "";
        }

        if (Index > (1906 + increament)) {
            allFifthSpan[19].classList.add("fadeInText");
            allFifthSpan[19].innerHTML = textArray4[19];
        } else {
            allFifthSpan[19].classList.remove("fadeInText");
            allFifthSpan[19].innerHtml = "";
        }

        if (Index > (1910 + increament)) {
            allFifthSpan[20].classList.add("fadeInText");
            allFifthSpan[20].innerHTML = textArray4[20];
        } else {
            allFifthSpan[20].classList.remove("fadeInText");
            allFifthSpan[20].innerHtml = "";
        }

        if (Index > (1914 + increament)) {
            allFifthSpan[21].classList.add("fadeInText");
            allFifthSpan[21].innerHTML = textArray4[21];
        } else {
            allFifthSpan[21].classList.remove("fadeInText");
            allFifthSpan[21].innerHtml = "";
        }

        if (Index > (1918 + increament)) {
            allFifthSpan[21].classList.add("fadeInText");
            allFifthSpan[21].innerHTML = textArray4[21];
        } else {
            allFifthSpan[21].classList.remove("fadeInText");
            allFifthSpan[21].innerHtml = "";
        }

        if (Index > (1922 + increament)) {
            allFifthSpan[22].classList.add("fadeInText");
            allFifthSpan[22].innerHTML = textArray4[22];
        } else {
            allFifthSpan[22].classList.remove("fadeInText");
            allFifthSpan[22].innerHtml = "";
        }

        if (Index > (1926 + increament)) {
            allFifthSpan[23].classList.add("fadeInText");
            allFifthSpan[23].innerHTML = textArray4[23];
        } else {
            allFifthSpan[23].classList.remove("fadeInText");
            allFifthSpan[23].innerHtml = "";
        }

        if (Index > (1930 + increament)) {
            allFifthSpan[24].classList.add("fadeInText");
            allFifthSpan[24].innerHTML = textArray5[0];
        } else {
            allFifthSpan[24].classList.remove("fadeInText");
            allFifthSpan[24].innerHtml = "";
        }

        if (Index > (1934 + increament)) {
            allFifthSpan[25].classList.add("fadeInText");
            allFifthSpan[25].innerHTML = textArray5[1] + "&nbsp";
        } else {
            allFifthSpan[25].classList.remove("fadeInText");
            allFifthSpan[25].innerHtml = "";
        }

        if (Index > (1938 + increament)) {
            allFifthSpan[26].classList.add("fadeInText");
            allFifthSpan[26].innerHTML = textArray5[2];
        } else {
            allFifthSpan[26].classList.remove("fadeInText");
            allFifthSpan[26].innerHtml = "";
        }

        if (Index > (1942 + increament)) {
            allFifthSpan[27].classList.add("fadeInText");
            allFifthSpan[27].innerHTML = textArray5[3];
        } else {
            allFifthSpan[27].classList.remove("fadeInText");
            allFifthSpan[27].innerHtml = "";
        }

        if (Index > (1946 + increament)) {
            allFifthSpan[28].classList.add("fadeInText");
            allFifthSpan[28].innerHTML = textArray5[4] + "&nbsp";
        } else {
            allFifthSpan[28].classList.remove("fadeInText");
            allFifthSpan[28].innerHtml = "";
        }

        if (Index > (1950 + increament)) {
            allFifthSpan[29].classList.add("fadeInText");
            allFifthSpan[29].innerHTML = textArray5[5];
        } else {
            allFifthSpan[29].classList.remove("fadeInText");
            allFifthSpan[29].innerHtml = "";
        }

        if (Index > (1954 + increament)) {
            allFifthSpan[30].classList.add("fadeInText");
            allFifthSpan[30].innerHTML = textArray5[6];
        } else {
            allFifthSpan[30].classList.remove("fadeInText");
            allFifthSpan[30].innerHtml = "";
        }

        if (Index > (1958 + increament)) {
            allFifthSpan[31].classList.add("fadeInText");
            allFifthSpan[31].innerHTML = textArray5[7];
        } else {
            allFifthSpan[31].classList.remove("fadeInText");
            allFifthSpan[31].innerHtml = "";
        }

        if (Index > (1962 + increament)) {
            allFifthSpan[32].classList.add("fadeInText");
            allFifthSpan[32].innerHTML = textArray5[8];
        } else {
            allFifthSpan[32].classList.remove("fadeInText");
            allFifthSpan[32].innerHtml = "";
        }

        if (Index > (1966 + increament)) {
            allFifthSpan[33].classList.add("fadeInText");
            allFifthSpan[33].innerHTML = textArray5[9];
        } else {
            allFifthSpan[33].classList.remove("fadeInText");
            allFifthSpan[33].innerHtml = "";
        }

        if (Index > (1970 + increament)) {
            allFifthSpan[34].classList.add("fadeInText");
            allFifthSpan[34].innerHTML = textArray5[10];
        } else {
            allFifthSpan[34].classList.remove("fadeInText");
            allFifthSpan[34].innerHtml = "";
        }

        if (Index > (1974 + increament)) {
            allFifthSpan[35].classList.add("fadeInText");
            allFifthSpan[35].innerHTML = textArray5[11];
        } else {
            allFifthSpan[35].classList.remove("fadeInText");
            allFifthSpan[35].innerHtml = "";
        }

        if (Index > (1978 + increament)) {
            allFifthSpan[36].classList.add("fadeInText");
            allFifthSpan[36].innerHTML = textArray5[12];
        } else {
            allFifthSpan[36].classList.remove("fadeInText");
            allFifthSpan[36].innerHtml = "";
        }

        if (Index > (1982 + increament)) {
            allFifthSpan[37].classList.add("fadeInText");
            allFifthSpan[37].innerHTML = textArray5[13];
        } else {
            allFifthSpan[37].classList.remove("fadeInText");
            allFifthSpan[37].innerHtml = "";
        }

        if (Index > (1986 + increament)) {
            allFifthSpan[38].classList.add("fadeInText");
            allFifthSpan[38].innerHTML = "," + "&nbsp";
        } else {
            allFifthSpan[38].classList.remove("fadeInText");
            allFifthSpan[38].innerHtml = "";
        }

        if (Index > (1990 + increament)) {
            allFifthSpan[39].classList.add("fadeInText");
            allFifthSpan[39].innerHTML = textArray5[14];
        } else {
            allFifthSpan[39].classList.remove("fadeInText");
            allFifthSpan[39].innerHtml = "";
        }

        if (Index > (1994 + increament)) {
            allFifthSpan[40].classList.add("fadeInText");
            allFifthSpan[40].innerHTML = textArray5[15];
        } else {
            allFifthSpan[40].classList.remove("fadeInText");
            allFifthSpan[40].innerHtml = "";
        }

        if (Index > (1998 + increament)) {
            allFifthSpan[41].classList.add("fadeInText");
            allFifthSpan[41].innerHTML = textArray5[16];
        } else {
            allFifthSpan[41].classList.remove("fadeInText");
            allFifthSpan[41].innerHtml = "";
        }

        if (Index > (2002 + increament)) {
            allFifthSpan[42].classList.add("fadeInText");
            allFifthSpan[42].innerHTML = textArray5[17];
        } else {
            allFifthSpan[42].classList.remove("fadeInText");
            allFifthSpan[42].innerHtml = "";
        }

        if (Index > (2006 + increament)) {
            allFifthSpan[43].classList.add("fadeInText");
            allFifthSpan[43].innerHTML = textArray5[18];
        } else {
            allFifthSpan[43].classList.remove("fadeInText");
            allFifthSpan[43].innerHtml = "";
        }

        if (Index > (2010 + increament)) {
            allFifthSpan[44].classList.add("fadeInText");
            allFifthSpan[44].innerHTML = textArray5[19];
        } else {
            allFifthSpan[44].classList.remove("fadeInText");
            allFifthSpan[44].innerHtml = "";
        }

        if (Index > (2014 + increament)) {
            allFifthSpan[45].classList.add("fadeInText");
            allFifthSpan[45].innerHTML = textArray5[20];
        } else {
            allFifthSpan[45].classList.remove("fadeInText");
            allFifthSpan[45].innerHtml = "";
        }

        if (Index > (2018 + increament)) {
            allFifthSpan[46].classList.add("fadeInText");
            allFifthSpan[46].innerHTML = textArray5[21];
        } else {
            allFifthSpan[46].classList.remove("fadeInText");
            allFifthSpan[46].innerHtml = "";
        }

        if (Index > (2022 + increament)) {
            allFifthSpan[47].classList.add("fadeInText");
            allFifthSpan[47].innerHTML = textArray5[22];
        } else {
            allFifthSpan[47].classList.remove("fadeInText");
            allFifthSpan[47].innerHtml = "";
        }

        if (Index > (2026 + increament)) {
            allFifthSpan[48].classList.add("fadeInText");
            allFifthSpan[48].innerHTML = textArray5[23];
        } else {
            allFifthSpan[48].classList.remove("fadeInText");
            allFifthSpan[48].innerHtml = "";
        }

        if (Index > (2030 + increament)) {
            allFifthSpan[49].classList.add("fadeInText");
            allFifthSpan[49].innerHTML = textArray6[0];
        } else {
            allFifthSpan[49].classList.remove("fadeInText");
            allFifthSpan[49].innerHtml = "";
        }

        if (Index > (2034 + increament)) {
            allFifthSpan[50].classList.add("fadeInText");
            allFifthSpan[50].innerHTML = textArray6[1];
        } else {
            allFifthSpan[50].classList.remove("fadeInText");
            allFifthSpan[50].innerHtml = "";
        }

        if (Index > (2038 + increament)) {
            allFifthSpan[51].classList.add("fadeInText");
            allFifthSpan[51].innerHTML = textArray6[2] + "&nbsp";
        } else {
            allFifthSpan[51].classList.remove("fadeInText");
            allFifthSpan[51].innerHtml = "";
        }

        if (Index > (2042 + increament)) {
            allFifthSpan[52].classList.add("fadeInText");
            allFifthSpan[52].innerHTML = textArray6[3];
        } else {
            allFifthSpan[52].classList.remove("fadeInText");
            allFifthSpan[52].innerHtml = "";
        }

        if (Index > (2046 + increament)) {
            allFifthSpan[53].classList.add("fadeInText");
            allFifthSpan[53].innerHTML = textArray6[4];
        } else {
            allFifthSpan[53].classList.remove("fadeInText");
            allFifthSpan[53].innerHtml = "";
        }

        if (Index > (2050 + increament)) {
            allFifthSpan[54].classList.add("fadeInText");
            allFifthSpan[54].innerHTML = textArray6[5];
        } else {
            allFifthSpan[54].classList.remove("fadeInText");
            allFifthSpan[54].innerHtml = "";
        }

        if (Index > (2054 + increament)) {
            allFifthSpan[55].classList.add("fadeInText");
            allFifthSpan[55].innerHTML = textArray6[6];
        } else {
            allFifthSpan[55].classList.remove("fadeInText");
            allFifthSpan[55].innerHtml = "";
        }

        if (Index > (2058 + increament)) {
            allFifthSpan[56].classList.add("fadeInText");
            allFifthSpan[56].innerHTML = textArray6[7];
        } else {
            allFifthSpan[56].classList.remove("fadeInText");
            allFifthSpan[56].innerHtml = "";
        }

        if (Index > (2062 + increament)) {
            allFifthSpan[57].classList.add("fadeInText");
            allFifthSpan[57].innerHTML = textArray6[8];
        } else {
            allFifthSpan[57].classList.remove("fadeInText");
            allFifthSpan[57].innerHtml = "";
        }

        if (Index > (2066 + increament)) {
            allFifthSpan[58].classList.add("fadeInText");
            allFifthSpan[58].innerHTML = textArray6[9];
        } else {
            allFifthSpan[58].classList.remove("fadeInText");
            allFifthSpan[58].innerHtml = "";
        }

        if (Index > (2070 + increament)) {
            allFifthSpan[59].classList.add("fadeInText");
            allFifthSpan[59].innerHTML = textArray6[10];
        } else {
            allFifthSpan[59].classList.remove("fadeInText");
            allFifthSpan[59].innerHtml = "";
        }

        if (Index > (2074 + increament)) {
            allFifthSpan[60].classList.add("fadeInText");
            allFifthSpan[60].innerHTML = textArray6[11];
        } else {
            allFifthSpan[60].classList.remove("fadeInText");
            allFifthSpan[60].innerHtml = "";
        }

        if (Index > (2078 + increament)) {
            allFifthSpan[61].classList.add("fadeInText");
            allFifthSpan[61].innerHTML = textArray6[12];
        } else {
            allFifthSpan[61].classList.remove("fadeInText");
            allFifthSpan[61].innerHtml = "";
        }

        if (Index > (2082 + increament)) {
            allFifthSpan[62].classList.add("fadeInText");
            allFifthSpan[62].innerHTML = textArray6[13] + "&nbsp";
        } else {
            allFifthSpan[62].classList.remove("fadeInText");
            allFifthSpan[62].innerHtml = "";
        }

        if (Index > (2086 + increament)) {
            allFifthSpan[63].classList.add("fadeInText");
            allFifthSpan[63].innerHTML = textArray6[14];
        } else {
            allFifthSpan[63].classList.remove("fadeInText");
            allFifthSpan[63].innerHtml = "";
        }

        if (Index > (2090 + increament)) {
            allFifthSpan[64].classList.add("fadeInText");
            allFifthSpan[64].innerHTML = textArray6[15];
        } else {
            allFifthSpan[64].classList.remove("fadeInText");
            allFifthSpan[64].innerHtml = "";
        }

        if (Index > (2094 + increament)) {
            allFifthSpan[65].classList.add("fadeInText");
            allFifthSpan[65].innerHTML = textArray6[16];
        } else {
            allFifthSpan[65].classList.remove("fadeInText");
            allFifthSpan[65].innerHtml = "";
        }

        if (Index > (2098 + increament)) {
            allFifthSpan[66].classList.add("fadeInText");
            allFifthSpan[66].innerHTML = textArray6[17] + "&nbsp";
        } else {
            allFifthSpan[66].classList.remove("fadeInText");
            allFifthSpan[66].innerHtml = "";
        }

        if (Index > (2102 + increament)) {
            allFifthSpan[67].classList.add("fadeInText");
            allFifthSpan[67].innerHTML = textArray6[18];
        } else {
            allFifthSpan[67].classList.remove("fadeInText");
            allFifthSpan[67].innerHtml = "";
        }

        if (Index > (2106 + increament)) {
            allFifthSpan[68].classList.add("fadeInText");
            allFifthSpan[68].innerHTML = textArray6[19];
        } else {
            allFifthSpan[68].classList.remove("fadeInText");
            allFifthSpan[68].innerHtml = "";
        }

        if (Index > (2110 + increament)) {
            allFifthSpan[69].classList.add("fadeInText");
            allFifthSpan[69].innerHTML = textArray6[20];
        } else {
            allFifthSpan[69].classList.remove("fadeInText");
            allFifthSpan[69].innerHtml = "";
        }

        if (Index > (2114 + increament)) {
            allFifthSpan[70].classList.add("fadeInText");
            allFifthSpan[70].innerHTML = textArray7[0];
        } else {
            allFifthSpan[70].classList.remove("fadeInText");
            allFifthSpan[70].innerHtml = "";
        }

        if (Index > (2118 + increament)) {
            allFifthSpan[71].classList.add("fadeInText");
            allFifthSpan[71].innerHTML = textArray7[1];
        } else {
            allFifthSpan[71].classList.remove("fadeInText");
            allFifthSpan[71].innerHtml = "";
        }

        if (Index > (2122 + increament)) {
            allFifthSpan[72].classList.add("fadeInText");
            allFifthSpan[72].innerHTML = textArray7[2];
        } else {
            allFifthSpan[72].classList.remove("fadeInText");
            allFifthSpan[72].innerHtml = "";
        }

        if (Index > (2126 + increament)) {
            allFifthSpan[73].classList.add("fadeInText");
            allFifthSpan[73].innerHTML = textArray7[3] + "&nbsp";
        } else {
            allFifthSpan[73].classList.remove("fadeInText");
            allFifthSpan[73].innerHtml = "";
        }

        if (Index > (2130 + increament)) {
            allFifthSpan[74].classList.add("fadeInText");
            allFifthSpan[74].innerHTML = textArray7[4];
        } else {
            allFifthSpan[74].classList.remove("fadeInText");
            allFifthSpan[74].innerHtml = "";
        }

        if (Index > (2134 + increament)) {
            allFifthSpan[75].classList.add("fadeInText");
            allFifthSpan[75].innerHTML = textArray7[5];
        } else {
            allFifthSpan[75].classList.remove("fadeInText");
            allFifthSpan[75].innerHtml = "";
        }

        if (Index > (2138 + increament)) {
            allFifthSpan[76].classList.add("fadeInText");
            allFifthSpan[76].innerHTML = textArray7[6];
        } else {
            allFifthSpan[76].classList.remove("fadeInText");
            allFifthSpan[76].innerHtml = "";
        }

        if (Index > (2142 + increament)) {
            allFifthSpan[77].classList.add("fadeInText");
            allFifthSpan[77].innerHTML = textArray7[7] + "&nbsp";
        } else {
            allFifthSpan[77].classList.remove("fadeInText");
            allFifthSpan[77].innerHtml = "";
        }

        if (Index > (2146 + increament)) {
            allFifthSpan[78].classList.add("fadeInText");
            allFifthSpan[78].innerHTML = textArray7[8];
        } else {
            allFifthSpan[78].classList.remove("fadeInText");
            allFifthSpan[78].innerHtml = "";
        }

        if (Index > (2150 + increament)) {
            allFifthSpan[79].classList.add("fadeInText");
            allFifthSpan[79].innerHTML = textArray7[9];
        } else {
            allFifthSpan[79].classList.remove("fadeInText");
            allFifthSpan[79].innerHtml = "";
        }

        if (Index > (2154 + increament)) {
            allFifthSpan[80].classList.add("fadeInText");
            allFifthSpan[80].innerHTML = textArray7[10] + "&nbsp";
        } else {
            allFifthSpan[80].classList.remove("fadeInText");
            allFifthSpan[80].innerHtml = "";
        }

        if (Index > (2158 + increament)) {
            allFifthSpan[81].classList.add("fadeInText");
            allFifthSpan[81].innerHTML = textArray7[11];
        } else {
            allFifthSpan[81].classList.remove("fadeInText");
            allFifthSpan[81].innerHtml = "";
        }

        if (Index > (2162 + increament)) {
            allFifthSpan[82].classList.add("fadeInText");
            allFifthSpan[82].innerHTML = textArray7[12];
        } else {
            allFifthSpan[82].classList.remove("fadeInText");
            allFifthSpan[82].innerHtml = "";
        }

        if (Index > (2166 + increament)) {
            allFifthSpan[83].classList.add("fadeInText");
            allFifthSpan[83].innerHTML = textArray7[13];
        } else {
            allFifthSpan[83].classList.remove("fadeInText");
            allFifthSpan[83].innerHtml = "";
        }

        if (Index > (2170 + increament)) {
            allFifthSpan[84].classList.add("fadeInText");
            allFifthSpan[84].innerHTML = textArray7[14];
        } else {
            allFifthSpan[84].classList.remove("fadeInText");
            allFifthSpan[84].innerHtml = "";
        }

        if (Index > (2174 + increament)) {
            allFifthSpan[85].classList.add("fadeInText");
            allFifthSpan[85].innerHTML = textArray7[15];
        } else {
            allFifthSpan[85].classList.remove("fadeInText");
            allFifthSpan[85].innerHtml = "";
        }

        if (Index > (2178 + increament)) {
            allFifthSpan[86].classList.add("fadeInText");
            allFifthSpan[86].innerHTML = textArray7[16];
        } else {
            allFifthSpan[86].classList.remove("fadeInText");
            allFifthSpan[86].innerHtml = "";
        }

        if (Index > (2182 + increament)) {
            allFifthSpan[87].classList.add("fadeInText");
            allFifthSpan[87].innerHTML = textArray7[17];
        } else {
            allFifthSpan[87].classList.remove("fadeInText");
            allFifthSpan[87].innerHtml = "";
        }

        if (Index > (2186 + increament)) {
            allFifthSpan[88].classList.add("fadeInText");
            allFifthSpan[88].innerHTML = textArray7[18] + "&nbsp";
        } else {
            allFifthSpan[88].classList.remove("fadeInText");
            allFifthSpan[88].innerHtml = "";
        }

        if (Index > (2190 + increament)) {
            allFifthSpan[89].classList.add("fadeInText");
            allFifthSpan[89].innerHTML = textArray7[19];
        } else {
            allFifthSpan[89].classList.remove("fadeInText");
            allFifthSpan[89].innerHtml = "";
        }

        if (Index > (2194 + increament)) {
            allFifthSpan[90].classList.add("fadeInText");
            allFifthSpan[90].innerHTML = textArray7[20];
        } else {
            allFifthSpan[90].classList.remove("fadeInText");
            allFifthSpan[90].innerHtml = "";
        }

        if (Index > (2198 + increament)) {
            allFifthSpan[91].classList.add("fadeInText");
            allFifthSpan[91].innerHTML = textArray7[21];
        } else {
            allFifthSpan[91].classList.remove("fadeInText");
            allFifthSpan[91].innerHtml = "";
        }

        if (Index > (2202 + increament)) {
            allFifthSpan[92].classList.add("fadeInText");
            allFifthSpan[92].innerHTML = textArray8[0];
        } else {
            allFifthSpan[92].classList.remove("fadeInText");
            allFifthSpan[92].innerHtml = "";
        }

        if (Index > (2206 + increament)) {
            allFifthSpan[93].classList.add("fadeInText");
            allFifthSpan[93].innerHTML = textArray8[1];
        } else {
            allFifthSpan[93].classList.remove("fadeInText");
            allFifthSpan[93].innerHtml = "";
        }

        if (Index > (2210 + increament)) {
            allFifthSpan[94].classList.add("fadeInText");
            allFifthSpan[94].innerHTML = textArray8[2];
        } else {
            allFifthSpan[94].classList.remove("fadeInText");
            allFifthSpan[94].innerHtml = "";
        }

        if (Index > (2214 + increament)) {
            allFifthSpan[95].classList.add("fadeInText");
            allFifthSpan[95].innerHTML = textArray8[3];
        } else {
            allFifthSpan[95].classList.remove("fadeInText");
            allFifthSpan[95].innerHtml = "";
        }

        if (Index > (2218 + increament)) {
            allFifthSpan[96].classList.add("fadeInText");
            allFifthSpan[96].innerHTML = textArray8[4];
        } else {
            allFifthSpan[96].classList.remove("fadeInText");
            allFifthSpan[96].innerHtml = "";
        }

        if (Index > (2222 + increament)) {
            allFifthSpan[97].classList.add("fadeInText");
            allFifthSpan[97].innerHTML = textArray8[5];
        } else {
            allFifthSpan[97].classList.remove("fadeInText");
            allFifthSpan[97].innerHtml = "";
        }

        if (Index > (2226 + increament)) {
            allFifthSpan[98].classList.add("fadeInText");
            allFifthSpan[98].innerHTML = textArray8[6];
        } else {
            allFifthSpan[98].classList.remove("fadeInText");
            allFifthSpan[98].innerHtml = "";
        }

        if (Index > (2230 + increament)) {
            allFifthSpan[99].classList.add("fadeInText");
            allFifthSpan[99].innerHTML = textArray8[7] + "&nbsp";
        } else {
            allFifthSpan[99].classList.remove("fadeInText");
            allFifthSpan[99].innerHtml = "";
        }

        if (Index > (2234 + increament)) {
            allFifthSpan[100].classList.add("fadeInText");
            allFifthSpan[100].innerHTML = textArray8[8];
        } else {
            allFifthSpan[100].classList.remove("fadeInText");
            allFifthSpan[100].innerHtml = "";
        }

        if (Index > (2238 + increament)) {
            allFifthSpan[101].classList.add("fadeInText");
            allFifthSpan[101].innerHTML = textArray8[9];
        } else {
            allFifthSpan[101].classList.remove("fadeInText");
            allFifthSpan[101].innerHtml = "";
        }

        if (Index > (2242 + increament)) {
            allFifthSpan[102].classList.add("fadeInText");
            allFifthSpan[102].innerHTML = textArray8[10];
        } else {
            allFifthSpan[102].classList.remove("fadeInText");
            allFifthSpan[102].innerHtml = "";
        }

        if (Index > (2246 + increament)) {
            allFifthSpan[103].classList.add("fadeInText");
            allFifthSpan[103].innerHTML = textArray8[11];
        } else {
            allFifthSpan[103].classList.remove("fadeInText");
            allFifthSpan[103].innerHtml = "";
        }

        if (Index > (2250 + increament)) {
            allFifthSpan[104].classList.add("fadeInText");
            allFifthSpan[104].innerHTML = textArray8[12];
        } else {
            allFifthSpan[104].classList.remove("fadeInText");
            allFifthSpan[104].innerHtml = "";
        }

        if (Index > (2254 + increament)) {
            allFifthSpan[105].classList.add("fadeInText");
            allFifthSpan[105].innerHTML = textArray8[13];
        } else {
            allFifthSpan[105].classList.remove("fadeInText");
            allFifthSpan[105].innerHtml = "";
        }

        if (Index > (2258 + increament)) {
            allFifthSpan[106].classList.add("fadeInText");
            allFifthSpan[106].innerHTML = textArray8[14];
        } else {
            allFifthSpan[106].classList.remove("fadeInText");
            allFifthSpan[106].innerHtml = "";
        }

        if (Index > (2262 + increament)) {
            allFifthSpan[107].classList.add("fadeInText");
            allFifthSpan[107].innerHTML = "," + "&nbsp";
        } else {
            allFifthSpan[107].classList.remove("fadeInText");
            allFifthSpan[107].innerHtml = "";
        }

        if (Index > (2266 + increament)) {
            allFifthSpan[108].classList.add("fadeInText");
            allFifthSpan[108].innerHTML = textArray8[15];
        } else {
            allFifthSpan[108].classList.remove("fadeInText");
            allFifthSpan[108].innerHtml = "";
        }

        if (Index > (2270 + increament)) {
            allFifthSpan[109].classList.add("fadeInText");
            allFifthSpan[109].innerHTML = textArray8[16] + "&nbsp";
        } else {
            allFifthSpan[109].classList.remove("fadeInText");
            allFifthSpan[109].innerHtml = "";
        }

        if (Index > (2274 + increament)) {
            allFifthSpan[110].classList.add("fadeInText");
            allFifthSpan[110].innerHTML = textArray8[17];
        } else {
            allFifthSpan[110].classList.remove("fadeInText");
            allFifthSpan[110].innerHtml = "";
        }

        if (Index > (2278 + increament)) {
            allFifthSpan[111].classList.add("fadeInText");
            allFifthSpan[111].innerHTML = textArray8[18];
        } else {
            allFifthSpan[111].classList.remove("fadeInText");
            allFifthSpan[111].innerHtml = "";
        }

        if (Index > (2282 + increament)) {
            allFifthSpan[112].classList.add("fadeInText");
            allFifthSpan[112].innerHTML = textArray8[19];
        } else {
            allFifthSpan[112].classList.remove("fadeInText");
            allFifthSpan[112].innerHtml = "";
        }

        if (Index > (2286 + increament)) {
            allFifthSpan[113].classList.add("fadeInText");
            allFifthSpan[113].innerHTML = textArray8[20] + "&nbsp";
        } else {
            allFifthSpan[113].classList.remove("fadeInText");
            allFifthSpan[113].innerHtml = "";
        }

        if (Index > (2290 + increament)) {
            allFifthSpan[114].classList.add("fadeInText");
            allFifthSpan[114].innerHTML = textArray8[21];
        } else {
            allFifthSpan[114].classList.remove("fadeInText");
            allFifthSpan[114].innerHtml = "";
        }

        if (Index > (2294 + increament)) {
            allFifthSpan[115].classList.add("fadeInText");
            allFifthSpan[115].innerHTML = textArray8[22];
        } else {
            allFifthSpan[115].classList.remove("fadeInText");
            allFifthSpan[115].innerHtml = "";
        }

        if (Index > (2298 + increament)) {
            allFifthSpan[116].classList.add("fadeInText");
            allFifthSpan[116].innerHTML = textArray9[0];
        } else {
            allFifthSpan[116].classList.remove("fadeInText");
            allFifthSpan[116].innerHtml = "";
        }

        if (Index > (2302 + increament)) {
            allFifthSpan[117].classList.add("fadeInText");
            allFifthSpan[117].innerHTML = textArray9[1];
        } else {
            allFifthSpan[117].classList.remove("fadeInText");
            allFifthSpan[117].innerHtml = "";
        }

        if (Index > (2306 + increament)) {
            allFifthSpan[118].classList.add("fadeInText");
            allFifthSpan[118].innerHTML = textArray9[2] + "&nbsp";
        } else {
            allFifthSpan[118].classList.remove("fadeInText");
            allFifthSpan[118].innerHtml = "";
        }

        if (Index > (2310 + increament)) {
            allFifthSpan[119].classList.add("fadeInText");
            allFifthSpan[119].innerHTML = textArray9[3];
        } else {
            allFifthSpan[119].classList.remove("fadeInText");
            allFifthSpan[119].innerHtml = "";
        }

        if (Index > (2314 + increament)) {
            allFifthSpan[120].classList.add("fadeInText");
            allFifthSpan[120].innerHTML = textArray9[4];
        } else {
            allFifthSpan[120].classList.remove("fadeInText");
            allFifthSpan[120].innerHtml = "";
        }

        if (Index > (2318 + increament)) {
            allFifthSpan[121].classList.add("fadeInText");
            allFifthSpan[121].innerHTML = textArray9[5];
        } else {
            allFifthSpan[121].classList.remove("fadeInText");
            allFifthSpan[121].innerHtml = "";
        }

        if (Index > (2322 + increament)) {
            allFifthSpan[122].classList.add("fadeInText");
            allFifthSpan[122].innerHTML = textArray9[6];
        } else {
            allFifthSpan[122].classList.remove("fadeInText");
            allFifthSpan[122].innerHtml = "";
        }

        if (Index > (2326 + increament)) {
            allFifthSpan[123].classList.add("fadeInText");
            allFifthSpan[123].innerHTML = textArray9[7];
        } else {
            allFifthSpan[123].classList.remove("fadeInText");
            allFifthSpan[123].innerHtml = "";
        }

        if (Index > (2330 + increament)) {
            allFifthSpan[124].classList.add("fadeInText");
            allFifthSpan[124].innerHTML = textArray9[8];
        } else {
            allFifthSpan[124].classList.remove("fadeInText");
            allFifthSpan[124].innerHtml = "";
        }

        if (Index > (2334 + increament)) {
            allFifthSpan[125].classList.add("fadeInText");
            allFifthSpan[125].innerHTML = textArray9[9];
        } else {
            allFifthSpan[125].classList.remove("fadeInText");
            allFifthSpan[125].innerHtml = "";
        }

        if (Index > (2338 + increament)) {
            allFifthSpan[126].classList.add("fadeInText");
            allFifthSpan[126].innerHTML = textArray9[10] + "&nbsp";
        } else {
            allFifthSpan[126].classList.remove("fadeInText");
            allFifthSpan[126].innerHtml = "";
        }

        if (Index > (2342 + increament)) {
            allFifthSpan[127].classList.add("fadeInText");
            allFifthSpan[127].innerHTML = textArray9[11];
        } else {
            allFifthSpan[127].classList.remove("fadeInText");
            allFifthSpan[127].innerHtml = "";
        }

        if (Index > (2346 + increament)) {
            allFifthSpan[128].classList.add("fadeInText");
            allFifthSpan[128].innerHTML = textArray9[12];
        } else {
            allFifthSpan[128].classList.remove("fadeInText");
            allFifthSpan[128].innerHtml = "";
        }

        if (Index > (2350 + increament)) {
            allFifthSpan[129].classList.add("fadeInText");
            allFifthSpan[129].innerHTML = textArray9[13];
        } else {
            allFifthSpan[129].classList.remove("fadeInText");
            allFifthSpan[129].innerHtml = "";
        }

        if (Index > (2354 + increament)) {
            allFifthSpan[130].classList.add("fadeInText");
            allFifthSpan[130].innerHTML = textArray9[14];
        } else {
            allFifthSpan[130].classList.remove("fadeInText");
            allFifthSpan[130].innerHtml = "";
        }

        if (Index > (2358 + increament)) {
            allFifthSpan[131].classList.add("fadeInText");
            allFifthSpan[131].innerHTML = textArray9[15];
        } else {
            allFifthSpan[131].classList.remove("fadeInText");
            allFifthSpan[131].innerHtml = "";
        }

        if (Index > (2362 + increament)) {
            allFifthSpan[132].classList.add("fadeInText");
            allFifthSpan[132].innerHTML = textArray9[16];
        } else {
            allFifthSpan[132].classList.remove("fadeInText");
            allFifthSpan[132].innerHtml = "";
        }

        if (Index > (2366 + increament)) {
            allFifthSpan[133].classList.add("fadeInText");
            allFifthSpan[133].innerHTML = textArray9[17];
        } else {
            allFifthSpan[133].classList.remove("fadeInText");
            allFifthSpan[133].innerHtml = "";
        }

        if (Index > (2370 + increament)) {
            allFifthSpan[134].classList.add("fadeInText");
            allFifthSpan[134].innerHTML = textArray9[18];
        } else {
            allFifthSpan[134].classList.remove("fadeInText");
            allFifthSpan[134].innerHtml = "";
        }

        if (Index > (2374 + increament)) {
            allFifthSpan[135].classList.add("fadeInText");
            allFifthSpan[135].innerHTML = textArray9[19];
        } else {
            allFifthSpan[135].classList.remove("fadeInText");
            allFifthSpan[135].innerHtml = "";
        }

        if (Index > (2378 + increament)) {
            allFifthSpan[136].classList.add("fadeInText");
            allFifthSpan[136].innerHTML = textArray9[20];
        } else {
            allFifthSpan[136].classList.remove("fadeInText");
            allFifthSpan[136].innerHtml = "";
        }

        if (Index > (2382 + increament)) {
            allFifthSpan[137].classList.add("fadeInText");
            allFifthSpan[137].innerHTML = textArray10[0];
        } else {
            allFifthSpan[137].classList.remove("fadeInText");
            allFifthSpan[137].innerHtml = "";
        }

        if (Index > (2386 + increament)) {
            allFifthSpan[138].classList.add("fadeInText");
            allFifthSpan[138].innerHTML = textArray10[1];
        } else {
            allFifthSpan[138].classList.remove("fadeInText");
            allFifthSpan[138].innerHtml = "";
        }

        if (Index > (2392 + increament)) {
            allFifthSpan[139].classList.add("fadeInText");
            allFifthSpan[139].innerHTML = textArray10[2];
        } else {
            allFifthSpan[139].classList.remove("fadeInText");
            allFifthSpan[139].innerHtml = "";
        }

        if (Index > (2396 + increament)) {
            allFifthSpan[140].classList.add("fadeInText");
            allFifthSpan[140].innerHTML = textArray10[3];
        } else {
            allFifthSpan[140].classList.remove("fadeInText");
            allFifthSpan[140].innerHtml = "";
        }

        if (Index > (2400 + increament)) {
            allFifthSpan[141].classList.add("fadeInText");
            allFifthSpan[141].innerHTML = textArray10[4];
        } else {
            allFifthSpan[141].classList.remove("fadeInText");
            allFifthSpan[141].innerHtml = "";
        }

        if (Index > (2402 + increament)) {
            allFifthSpan[142].classList.add("fadeInText");
            allFifthSpan[142].innerHTML = textArray10[5];
        } else {
            allFifthSpan[142].classList.remove("fadeInText");
            allFifthSpan[142].innerHtml = "";
        }

        if (Index > (2406 + increament)) {
            allFifthSpan[143].classList.add("fadeInText");
            allFifthSpan[143].innerHTML = textArray10[6] + "&nbsp";
        } else {
            allFifthSpan[143].classList.remove("fadeInText");
            allFifthSpan[143].innerHtml = "";
        }

        if (Index > (2410 + increament)) {
            allFifthSpan[144].classList.add("fadeInText");
            allFifthSpan[144].innerHTML = textArray10[7];
        } else {
            allFifthSpan[144].classList.remove("fadeInText");
            allFifthSpan[144].innerHtml = "";
        }

        if (Index > (2414 + increament)) {
            allFifthSpan[145].classList.add("fadeInText");
            allFifthSpan[145].innerHTML = textArray10[8];
        } else {
            allFifthSpan[145].classList.remove("fadeInText");
            allFifthSpan[145].innerHtml = "";
        }

        if (Index > (2418 + increament)) {
            allFifthSpan[146].classList.add("fadeInText");
            allFifthSpan[146].innerHTML = textArray10[9] + "&nbsp";
        } else {
            allFifthSpan[146].classList.remove("fadeInText");
            allFifthSpan[146].innerHtml = "";
        }

        if (Index > (2422 + increament)) {
            allFifthSpan[147].classList.add("fadeInText");
            allFifthSpan[147].innerHTML = textArray10[10];
        } else {
            allFifthSpan[147].classList.remove("fadeInText");
            allFifthSpan[147].innerHtml = "";
        }

        if (Index > (2426 + increament)) {
            allFifthSpan[148].classList.add("fadeInText");
            allFifthSpan[148].innerHTML = textArray10[11];
        } else {
            allFifthSpan[148].classList.remove("fadeInText");
            allFifthSpan[148].innerHtml = "";
        }

        if (Index > (2430 + increament)) {
            allFifthSpan[149].classList.add("fadeInText");
            allFifthSpan[149].innerHTML = textArray10[12];
        } else {
            allFifthSpan[149].classList.remove("fadeInText");
            allFifthSpan[149].innerHtml = "";
        }

        if (Index > (2434 + increament)) {
            allFifthSpan[150].classList.add("fadeInText");
            allFifthSpan[150].innerHTML = textArray10[13];
        } else {
            allFifthSpan[150].classList.remove("fadeInText");
            allFifthSpan[150].innerHtml = "";
        }

        if (Index > (2438 + increament)) {
            allFifthSpan[151].classList.add("fadeInText");
            allFifthSpan[151].innerHTML = textArray10[14];
        } else {
            allFifthSpan[151].classList.remove("fadeInText");
            allFifthSpan[151].innerHtml = "";
        }

        if (Index > (2442 + increament)) {
            allFifthSpan[152].classList.add("fadeInText");
            allFifthSpan[152].innerHTML = textArray10[15];
        } else {
            allFifthSpan[152].classList.remove("fadeInText");
            allFifthSpan[152].innerHtml = "";
        }

        if (Index > (2446 + increament)) {
            allFifthSpan[153].classList.add("fadeInText");
            allFifthSpan[153].innerHTML = textArray10[16];
        } else {
            allFifthSpan[153].classList.remove("fadeInText");
            allFifthSpan[153].innerHtml = "";
        }

        if (Index > (2450 + increament)) {
            allFifthSpan[154].classList.add("fadeInText");
            allFifthSpan[154].innerHTML = textArray10[17];
        } else {
            allFifthSpan[154].classList.remove("fadeInText");
            allFifthSpan[154].innerHtml = "";
        }

        if (Index > (2454 + increament)) {
            allFifthSpan[155].classList.add("fadeInText");
            allFifthSpan[155].innerHTML = textArray10[18];
        } else {
            allFifthSpan[155].classList.remove("fadeInText");
            allFifthSpan[155].innerHtml = "";
        }

        if (Index > (2458 + increament)) {
            allFifthSpan[156].classList.add("fadeInText");
            allFifthSpan[156].innerHTML = textArray10[19];
        } else {
            allFifthSpan[156].classList.remove("fadeInText");
            allFifthSpan[156].innerHtml = "";
        }

        if (Index > (2462 + increament)) {
            allFifthSpan[157].classList.add("fadeInText");
            allFifthSpan[157].innerHTML = textArray10[20];
        } else {
            allFifthSpan[157].classList.remove("fadeInText");
            allFifthSpan[157].innerHtml = "";
        }

        if (Index > (2466 + increament)) {
            allFifthSpan[158].classList.add("fadeInText");
            allFifthSpan[158].innerHTML = textArray10[21];
        } else {
            allFifthSpan[158].classList.remove("fadeInText");
            allFifthSpan[158].innerHtml = "";
        }

        if (Index > (2472 + increament)) {
            // main 2060
            // 2125
            // 2110
            // 2055
            // new 2421
            // new 2476
            // after edition 2470

            wholeLastPhrases.style.transform = `translateY(-${(Index - (2472 + increament)) * 3 <= 50 ? "50" : (Index - (2472 + increament)) * 3
                }%)`;
            // mainFooter.style.transform = `translateY(-${(Index - (2472+increament)) * 3 >= 100 ? "100" : (Index - (2472+increament)) * 3}%)`;
            wholeLastPhrases.style.transition = `all 2s 0 linear`;
            // mainFooter.style.transition = `all 2s 0 linear`;
            indicatorsWrapper.style.transform = `translateY(-${(Index - (2489 + increament)) * 3 <= 0 ? "0" : (Index - (2489 + increament)) * 3}%)`;
            indicatorsWrapper.style.transition = `all 2s 0 linear`;
        } else {
            mainFooter.style.transform = `translateY(100%)`
            wholeLastPhrases.style.transition = `all 2s 0 linear`;
            mainFooter.style.transition = `all 2s 0 linear`;
            // wholeLastPhrases.style.transform = `translateY(-50%)`;
            wholeLastPhrases.style.transform = `translateY(0%)`;
            wholeLastPhrases.style.transition = `all 2s 0 linear`;
            indicatorsWrapper.style.transform = `translateY(0%)`;
            indicatorsWrapper.style.transition = `all 2s 0 linear`;

        }



        if (Index > 2494) {
            wholeLastPhrases.style.transform = `translateY(-${(Index - (2494 + increament)) * 3 <= 50 ? "50" : (Index - (2494 + increament)) * 3
                }%)`;
            // mainFooter.style.transform = `translateY(-${(Index - (2472+increament)) * 3 >= 100 ? "100" : (Index - (2472+increament)) * 3}%)`;
            wholeLastPhrases.style.transition = `all 2s 0 linear`;
            // mainFooter.style.transform = `translateY(-${(Index - (2472+increament)) * 3 >= 100 ? "100" : (Index - (2472+increament)) * 3}%)`;
            wholeLastPhrases.style.transition = `all 2s 0 linear`;
            mainFooter.style.transform = `translateY(-${(Index - (2494 + increament)) * 3 >= 100 ? "100" : (Index - (2494 + increament)) * 3}%)`;
            mainFooter.style.transition = `all 2s 0 linear`
        }
        else {
            wholeLastPhrases.style.transition = `all 2s 0 linear`;
            wholeLastPhrases.style.transform = `translateY(0%)`;
            wholeLastPhrases.style.transition = `all 2s 0 linear`;
            mainFooter.style.transform = `translateY(100%)`;
            mainFooter.style.transition = `all 2s 0 linear`;
        }


        // Second Section First Line

        // End Second Section
    } else {
        firstSection.classList.remove("fadeInPage");
        indicatorsWrapper.style.transform = `translateY(0%)`;
        mainFooter.style.transform = `translateY(100%)`
    }
});

