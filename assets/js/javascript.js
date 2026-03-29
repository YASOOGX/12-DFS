// start basic 
// // //////load
document.getElementsByTagName('body')[0].classList.add('loaderlodging__body');
window.onload = function() {
    document.getElementsByClassName('loaderlodging')[0].classList.add('remove');
    document.getElementsByClassName('loaderlodging__body')[0].classList.add('afterloading');
}
// head.onclick = function () {
//   window.scrollTo({
//     top: 0,
//     left: 0,
//     behavior: "smooth",
//   });
// };


let bar = document.querySelector("header .bars")
let phone_menu = document.querySelector("header .phone-menu")
let meun_slide = document.querySelector("header .phone-menu ul")
let end = document.querySelector(".end")
// let request = document.querySelector(".request")

let header = document.querySelector("header");

end.onclick = function () {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
    });
};

// request.onclick = function () {
//     window.scrollTo({
//         top: 0,
//         left: 0,
//         behavior: "smooth",
//     });
// };

window.onscroll = function () {
    if (scrollY >= 300) {
        header.classList.add("header-fixed");
        end.classList.add("d-block");
    } else {
        header.classList.remove("header-fixed");
        end.classList.remove("d-block");
    }
};



bar.onclick = () => {
    bar.classList.toggle("change");
    if (meun_slide.classList.contains("left-0")) {
        meun_slide.classList.remove("left-0")
        setTimeout(() => {
            phone_menu.classList.remove("d-block")
        }, 1000);
    }
    else {
        phone_menu.classList.add("d-block")
        setTimeout(() => {
            meun_slide.classList.add("left-0")
        }, 5);
    }
}



// /////////////////////////////////////
// // plugins
// $(".fade1")
//   .slick({
//     infinite: true,
//     autoplay: true,
//     speed: 500,
//     fade: true,
//     cssEase: "linear",
//     rtl: true,
//   })
//   .slickAnimation();
// // start swip photo 

$('.slider-for').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: true,
  autoplay: true,
  speed: 300,
  asNavFor: '.slider-nav',
  rtl: true,
});
$('.slider-nav').slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  asNavFor: '.slider-for',
  autoplay: true,
  speed: 300,
  dots: true,
  centerMode: true,
  focusOnSelect: true,
    rtl: true,
});

// // $(".autoplay")
// //   .slick({
// //     slidesToShow: 1,
// //     slidesToScroll: 1,
// //     autoplay: true,
// //     autoplaySpeed: 2300,
// //     rtl:true
// //   }).slickAnimation();
// // ////autoplay 2
(function ($) {
    "use strict";

    if (screen.width <= 350) {
        $(".autoplay2").slick({
            dots: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2300,
            rtl: true
        });
    }
    else if (screen.width <= 768) {
        $(".autoplay2").slick({
            dots: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2300,
            rtl: true
        });
    }
    else if (screen.width <= 991) {
        $(".autoplay2").slick({
            dots: true,
            slidesToShow: 3,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2300,
            rtl: true
        });
    }
    else if (screen.width >= 991) {
        $(".autoplay2").slick({
            dots: true,
            slidesToShow: 5,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2300,
            rtl: true
        });
    }

})(jQuery);

(function ($) {
    "use strict";

    if (screen.width <= 350) {
        $(".autoplay3").slick({
            dots: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2300,
            rtl: true
        });
    }
    else if (screen.width <= 768) {
        $(".autoplay3").slick({
            dots: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2300,
            rtl: true
        });
    }
    else if (screen.width <= 991) {
        $(".autoplay3").slick({
            dots: true,
            slidesToShow: 2,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2300,
            rtl: true
        });
    }
    else if (screen.width >= 991) {
        $(".autoplay3").slick({
            dots: true,
            slidesToShow: 3,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2300,
            rtl: true
        });
    }

})(jQuery);

// // end slider
// ////////////////////////
// // start animation scroll
AOS.init();
// // end animation scroll
// //////////////////////////////
// // // start auto type
document.addEventListener("DOMContentLoaded", function() {
  const exampleText = ['شركة الحدود المميزة'];
  const exampleTyping = new AutoTyping('.auto', exampleText, {
      typeSpeed: 50,
      deleteSpeed: 50,
      waitBeforeDelete: 2000,
      waitBetweenWords: 500,
  });
  exampleTyping.start()
});
// // ///////////////////////////////

// // start counter
//      // count in who us slide

// // end count in who us slide


// // end counter 
var x, i, j, l, ll, selElmnt, a, b, c;
/*look for any elements with the class "custom-select":*/
x = document.getElementsByClassName("custom-select");
l = x.length;
for (i = 0; i < l; i++) {
  selElmnt = x[i].getElementsByTagName("select")[0];
  ll = selElmnt.length;
  /*for each element, create a new DIV that will act as the selected item:*/
  a = document.createElement("DIV");
  a.setAttribute("class", "select-selected");
  a.innerHTML = selElmnt.options[selElmnt.selectedIndex].innerHTML;
  x[i].appendChild(a);
  /*for each element, create a new DIV that will contain the option list:*/
  b = document.createElement("DIV");
  b.setAttribute("class", "select-items select-hide");
  for (j = 1; j < ll; j++) {
    /*for each option in the original select element,
    create a new DIV that will act as an option item:*/
    c = document.createElement("DIV");
    c.innerHTML = selElmnt.options[j].innerHTML;
    c.addEventListener("click", function(e) {
        /*when an item is clicked, update the original select box,
        and the selected item:*/
        var y, i, k, s, h, sl, yl;
        s = this.parentNode.parentNode.getElementsByTagName("select")[0];
        sl = s.length;
        h = this.parentNode.previousSibling;
        for (i = 0; i < sl; i++) {
          if (s.options[i].innerHTML == this.innerHTML) {
            s.selectedIndex = i;
            h.innerHTML = this.innerHTML;
            y = this.parentNode.getElementsByClassName("same-as-selected");
            yl = y.length;
            for (k = 0; k < yl; k++) {
              y[k].removeAttribute("class");
            }
            this.setAttribute("class", "same-as-selected");
            break;
          }
        }
        h.click();
    });
    b.appendChild(c);
  }
  x[i].appendChild(b);
  a.addEventListener("click", function(e) {
      /*when the select box is clicked, close any other select boxes,
      and open/close the current select box:*/
      e.stopPropagation();
      closeAllSelect(this);
      this.nextSibling.classList.toggle("select-hide");
      this.classList.toggle("select-arrow-active");
    });
}
function closeAllSelect(elmnt) {
  /*a function that will close all select boxes in the document,
  except the current select box:*/
  var x, y, i, xl, yl, arrNo = [];
  x = document.getElementsByClassName("select-items");
  y = document.getElementsByClassName("select-selected");
  xl = x.length;
  yl = y.length;
  for (i = 0; i < yl; i++) {
    if (elmnt == y[i]) {
      arrNo.push(i)
    } else {
      y[i].classList.remove("select-arrow-active");
    }
  }
  for (i = 0; i < xl; i++) {
    if (arrNo.indexOf(i)) {
      x[i].classList.add("select-hide");
    }
  }
}
/*if the user clicks anywhere outside the select box,
then close all select boxes:*/
document.addEventListener("click", closeAllSelect);