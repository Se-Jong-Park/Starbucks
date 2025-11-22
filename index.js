console.log('안녕');
const searchEl = document.querySelector('.search'); 
const searchInputEl = document.querySelector('.search input');

// 클릭 했을 때 포커스를 실행
searchEl.addEventListener('click', function(){
  searchInputEl.focus();
});
// 포커스 되면 placeholder 기능으로 통합검색 보여줌
searchInputEl.addEventListener('focus', function() {
  searchInputEl.setAttribute('placeholder', '통합검색');
  searchEl.classList.add('focused');
});
// 포커스 빠지면 placeholder 통합 검색 지우기
searchInputEl.addEventListener('blur', function() {
  searchInputEl.setAttribute('placeholder', '');
  searchEl.classList.remove('focused');
});

// 이렇게도 할 수 있다.
// const searchEl = document.querySelector('.search'); 
// const searchInputEl = searchEl.querySelector('.search input');

// console.log(searchEl); // defer를 안해주면 null이 정상
// console.log(searchInputEl);

// 배지
const badgesEl = document.querySelector('#head_layout .badges');
const totopEl = document.querySelector('#to-top');
window.addEventListener('scroll',_.throttle(function(){
  if (window.scrollY > 500) {
    // 배지 보이기
    // badgesEl.style.display = 'none';
    // gasp.to(요소, 지속시간)
    gsap.to(badgesEl, .6, {
      opacity:0
    })
    // 상단버튼 보이기
    gsap.to(totopEl, .6, {
      x:0
    })
        
  }else {
    // 배지 숨기기
    // badgesEl.style.display = 'block';
    gsap.to(badgesEl, .6, {
      opacity:1
    })
    gsap.to(totopEl, .6, {
      x:500
    })
  }
}, 300));

totopEl.addEventListener('click', function(){
  gsap.to(window, .7, {
    scrollTo:0
  })
});

const fadeinEls = document.querySelectorAll('section.banner .fade-in');
// console.log(fadeinEl);
fadeinEls.forEach(function(fadeEl, index){
  gsap.to(fadeEl, .5, {
    opacity: 1,
    delay: (index +1) * .3
  })
});

new Swiper('.notice-line .swiper-container', {
  direction: 'vertical', //수직 슬라이드
  autoplay: true, // 자동 재생 여부
  loop: true // 반복 재생 여부
});

new Swiper('.promotion .swiper-container', {
  autoplay : {
    delay : 5000 // 5초마다 슬라이드 재생
  },
  loop: true,
  centeredSlides: true, // 1번 슬라이드가 가운데 보이기
  slidesPerView : 3, // 한번에 보여줄 슬라이드 개수
  spaceBetween : 10, // 슬라이드 사이 여백
  pagination: {
    el: '.promotion .swiper-pagination',
    clickable: true
  },
  navigation: {
    prevEl: '.promotion .swiper-prev',
    nextEl: '.promotion .swiper-next'
  }
});

// promotion 슬라이드 토글 기능
// 슬라이드 영역
const promotionEl = document.querySelector('.promotion');
// 슬라이드 영역 토글하는 버튼 
const promotionToggleEl = document.querySelector('.toggle-promotion')

// console.log(promotionEl);
// console.log(promotionToggleEl);

promotionToggleEl.addEventListener('click', function() {
  // console.log(promotionEl.classList.contains('hide'));
  if (promotionEl.classList.contains('hide')) {
    // 요소에 hide 클래스 존재
    promotionEl.classList.remove('hide');
  } else {
    // 요소에 hide 클래스
    promotionEl.classList.add('hide');
  }
});

// 스크롤 영역 감지
const spyEls = document.querySelectorAll('section.scroll-spy');
// console.log(spyEls);
// 각 요소들 기능 처리
spyEls.forEach(function(spyEl){
  new ScrollMagic.Scene({
    triggerElement:spyEl
    ,triggerHook: 0.8
  })
  .setClassToggle(spyEl, 'show')
  .addTo(new ScrollMagic.Controller());
});

// AWARDS SWIPE
new Swiper('.awards .swiper-container', {
  slidesPerView:5,
  loop:true,
  spaceBetween: 30,
  autoplay: {
    delay:3000
  },
  navigation: {
    prevEl : '.awards .swiper-prev',
    nextEl : '.awards .swiper-next'
  }
});