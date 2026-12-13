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
  centeredSlides: false,

  pagination: {
    el: '.swiper-pagination',
    clickable: true
  }
})

const hiddenSlides = document.querySelectorAll('.swiper-slide-hidden')
const extraSlides = document.querySelectorAll('.swiper-slide-extra')
const button = document.querySelector('.open-btn button')
const images = document.querySelector('.btn-icons')
let isHidden = true

button.addEventListener('click', () => {
  if (isHidden) {
    hiddenSlides.forEach((slide) => {
      slide.classList.remove('swiper-slide-hidden')
    })
    extraSlides.forEach((slide) => {
      slide.classList.remove('swiper-slide-extra')
    })
    images.classList.add('btn-icons-open')
    button.textContent = 'Скрыть'
    isHidden = false
  } else {
    if (window.innerWidth > 1020) {
      hiddenSlides.forEach((slide) => {
        slide.classList.remove('swiper-slide-hidden')
      })
    } else {
      hiddenSlides.forEach((slide) => {
        slide.classList.add('swiper-slide-hidden')
      })
    }
    extraSlides.forEach((slide) => {
      slide.classList.add('swiper-slide-extra')
    })
    images.classList.remove('btn-icons-open')
    button.textContent = 'Показать все'
    isHidden = true
  }
})

window.addEventListener('resize', onResize)
onResize()

function onResize() {
  if (window.innerWidth > 1020) {
    hiddenSlides.forEach((slide) => {
      slide.classList.remove('swiper-slide-hidden')
    })
  } else if (isHidden) {
    hiddenSlides.forEach((slide) => {
      slide.classList.add('swiper-slide-hidden')
    })
  }
}

const burgerBtn = document.querySelector('.menu')
const navMenu = document.querySelector('.nav-menu')
const closeBtn = document.querySelector('.delete')
const backdrop = document.querySelector('.nav-menu-backdrop')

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
