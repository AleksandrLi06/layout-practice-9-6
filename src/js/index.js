import '../scss/style.scss'
import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const swiper = new Swiper('.swiper', {
  modules: [Pagination],
  direction: 'horizontal',
  loop: true,

  slidesPerView: 'auto',
  spaceBetween: 16,
  centeredSlides: false,

  pagination: {
    el: '.swiper-pagination',
    clickable: true
  }
})

const aboutButton = document.querySelector('.about__more-btn')
const aboutText = document.querySelectorAll('.about__text--more')
const aboutIcon = document.querySelector('.about__more-icon')
let aboutIsHidden = true

if (aboutButton) {
  aboutButton.addEventListener('click', () => {
    if (aboutIsHidden) {
      aboutText.forEach((slide) => {
        slide.classList.remove('about__text--more')
      })
      if (aboutIcon) aboutIcon.classList.add('about__more-icon--open')
      aboutButton.lastChild.textContent = ' Скрыть'
      aboutIsHidden = false
    } else {
      aboutText.forEach((slide) => {
        slide.classList.add('about__text--more')
      })
      if (aboutIcon) aboutIcon.classList.remove('about__more-icon--open')
      aboutButton.lastChild.textContent = ' Читать далее'
      aboutIsHidden = true
    }
  })
}

// !-- ТРЕТЬЯ ЧАСТЬ  -->

const hiddenSlides = document.querySelectorAll('.brands__slide--hidden')
const extraSlides = document.querySelectorAll('.brands__slide--extra')
const button = document.querySelector('.brands__more-btn')
const images = document.querySelector('.brands__more-icon')
let isHidden = true

button.addEventListener('click', () => {
  if (isHidden) {
    hiddenSlides.forEach((slide) => {
      slide.classList.remove('brands__slide--hidden')
    })
    extraSlides.forEach((slide) => {
      slide.classList.remove('brands__slide--extra')
    })
    images.classList.add('brands__more-icon--open')
    button.textContent = 'Скрыть'
    isHidden = false
  } else {
    if (window.innerWidth > 1020) {
      hiddenSlides.forEach((slide) => {
        slide.classList.remove('brands__slide--hidden')
      })
    } else {
      hiddenSlides.forEach((slide) => {
        slide.classList.add('brands__slide--hidden')
      })
    }
    extraSlides.forEach((slide) => {
      slide.classList.add('brands__slide--extra')
    })
    images.classList.remove('brands__more-icon--open')
    button.textContent = 'Показать все'
    isHidden = true
  }
})

window.addEventListener('resize', onResize)
onResize()

function onResize() {
  if (window.innerWidth > 1020) {
    hiddenSlides.forEach((slide) => {
      slide.classList.remove('brands__slide--hidden')
    })
  } else if (isHidden) {
    hiddenSlides.forEach((slide) => {
      slide.classList.add('brands__slide--hidden')
    })
  }
}

const burgerBtn = document.querySelector('.header__burger-btn')
const navMenu = document.querySelector('.nav-menu')
const closeBtn = document.querySelector('.nav-menu__close-btn')
const backdrop = document.querySelector('.nav-menu__backdrop')

if (burgerBtn && navMenu) {
  burgerBtn.addEventListener('click', () => {
    navMenu.classList.add('nav-menu--open')
  })
}
if (closeBtn && navMenu) {
  closeBtn.addEventListener('click', () => {
    navMenu.classList.remove('nav-menu--open')
  })
}
if (backdrop && navMenu) {
  backdrop.addEventListener('click', () => {
    navMenu.classList.remove('nav-menu--open')
  })
}

// <!-- ЧЕТВЕРТАЯ ЧАСТЬ -->
// const swiper = new Swiper('.swiper', {
//     direction: 'horizontal',
//     loop: true,

//     slidesPerView: 'auto',
//     centeredSlides: false,

//    pagination: {
//     el: '.swiper-pagination',
//     clickable: true,
//  },
// });

const lastFourItems = document.querySelectorAll('.hidden')
const repairButton = document.querySelector('.repair__btn')
const repairicon = document.querySelector('.repair__icon')
let repairisHidden = true

repairButton.addEventListener('click', () => {
  if (repairisHidden) {
    lastFourItems.forEach((slide) => {
      slide.classList.remove('hidden')
    })
    if (repairicon) repairicon.classList.add('repair__icon-open')
    repairButton.textContent = 'Скрыть'
    repairisHidden = false
  } else {
    lastFourItems.forEach((slide) => {
      slide.classList.add('hidden')
    })
    if (repairicon) repairicon.classList.remove('repair__icon-open')
    repairButton.textContent = 'Показать все'
    repairisHidden = true
  }
})
