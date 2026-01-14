$(document).ready(function () {
    // Add smooth scrolling to all links in navbar + footer link
    $(".navbar a, footer a[href='#myPage']").on('click', function (event) {
        // Make sure this.hash has a value before overriding default behavior
        if (this.hash !== "") {
            // Prevent default anchor click behavior
            event.preventDefault();

            // Store hash
            var hash = this.hash;

            // Using jQuery's animate() method to add smooth page scroll
            // The optional number (900) specifies the number of milliseconds it takes to scroll to the specified area
            $('html, body').animate({
                scrollTop: $(hash).offset().top
            }, 900, function () {

                // Add hash (#) to URL when done scrolling (default click behavior)
                window.location.hash = hash;
            });
        } // End if
    });

    $(window).scroll(function () {
        $(".slideanim").each(function () {
            var pos = $(this).offset().top;

            var winTop = $(window).scrollTop();
            if (pos < winTop + 600) {
                $(this).addClass("slide");
            }
        });
    });
})

// 텍스트 슬라이스 구현
document.addEventListener("DOMContentLoaded", () => {
    const helloText = "안녕하세요";
    const nameText = "윤민재입니다";

    const helloE1 = document.getElementById("type-hello");
    const nameE1 = document.getElementById("type-name");

    let i = 0;
    let j = 0;

    function typeHello(){
        if(i < helloText.length) {
            helloE1.textContent += helloText[i];
            i++;
            setTimeout(typeHello, 120);
        }else {
            setTimeout(typeName, 400);
        }
    }
    function typeName() {
        if (j < nameText.length) {
            nameE1.textContent += nameText[j];
            j++;
            setTimeout(typeName, 120);
        }else{
            setTimeout(eraseName, 1200)
        }
    }

    function eraseName(){
        if(j > 0){
            nameE1.textContent = nameText.slice(0, j-1);
            j --;
            setTimeout(eraseName, 70);
        }else{
            setTimeout(eraseHello, 200)
        }
    }

    function eraseHello(){
        if (i > 0) {
            helloE1.textContent = helloText.slice(0, i-1);
            i--;
            setTimeout(eraseHello, 80);
        }else{
            setTimeout(typeHello, 300);
        }
    }

    helloE1.textContent = "";
    nameE1.textContent = "";
    i = 0;
    j = 0;

    typeHello();
});


//스와이퍼 구현
document.addEventListener('DOMContentLoaded', () => {
  const idolSwiper = new Swiper('.idol-swiper', {
    loop: true,
    speed: 900,
    grabCursor: true,
    autoplay: {
      delay: 2800,
      disableOnInteraction: false
    },
    navigation: {
      nextEl: '.idol-swiper .swiper-button-next',
      prevEl: '.idol-swiper .swiper-button-prev',
    },
  });
});



// 위로 천천히 올라가는 버튼
document.addEventListener("DOMContentLoaded", () => {
  const topBtn = document.querySelector(".fab-top");

  if (!topBtn) return;

  topBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});
