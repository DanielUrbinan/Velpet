/* eslint-disable camelcase */
/* eslint-disable no-unused-vars */
/* eslint-disable prefer-const */
import EmblaCarousel from 'embla-carousel'
import Autoplay from 'embla-carousel-autoplay'

// history.scrollRestoration = 'manual'
window.scrollTo(0, 0)
/* -----------Elements------------ */
/* --------------------------DESKTOP---------------- */
const dog = document.querySelector('.dog')
const cat = document.querySelector('.cat')
const city = document.querySelector('.city')
const subdog = document.querySelector('.sub-dog')
const subcat = document.querySelector('.sub-cat')
const subcity = document.querySelector('.sub-city')
const mobile = window.matchMedia('(max-width: 650px)')
const selected_city = document.querySelector('.selected-city')

const menus = [subdog, subcat, subcity]

// eslint-disable-next-line camelcase
const menu_close = () => {
  menus.forEach((mn) => {
    mn.classList.remove('appears')
  })
}
const dropdown = (trigger, menu) => {
  const openMenu = () => {
    menu.classList.add('appears')
  }
  const closeMenu = () => {
    menu.classList.remove('appears')
  }
  const toggleMenu = () => {
    menus.forEach((mn) => {
      if (mn !== menu) {
        mn.classList.remove('appears')
      }
    })
    menu.classList.toggle('appears')
  }
  const setDropdownBehavior = () => {
    // Remove previous behavior
    trigger.removeEventListener('click', toggleMenu)
    trigger.removeEventListener('mouseenter', openMenu)
    trigger.removeEventListener('mouseleave', closeMenu)
    // Reset submenu
    menu.classList.remove('appears')
    if (mobile.matches) {
      trigger.addEventListener('click', toggleMenu)
    } else {
      trigger.addEventListener('mouseenter', openMenu)
      trigger.addEventListener('mouseleave', closeMenu)
    }
  }
  // Initial configuration
  setDropdownBehavior()
  // Reconfigure when crossing 650px
  mobile.addEventListener('change', setDropdownBehavior)
}

dropdown(dog, subdog)
dropdown(cat, subcat)
dropdown(city, subcity)

subcity.addEventListener('click', (event) => {
  const cityOption = event.target.closest('a')
  if (!cityOption) return
  event.preventDefault()
  selected_city.textContent = cityOption.textContent
  subcity.classList.remove('appears')
})
/* --------------------------MOBILE---------------- */

const menuBtn = document.querySelector('.button-menu')
const category = document.querySelector('.category')
const overlay = document.querySelector('.overlay')

menuBtn.addEventListener('click', () => {
  category.classList.toggle('menu-commute')
  overlay.classList.toggle('overlay-on')
  menu_close()
})

overlay.addEventListener('click', () => {
  category.classList.remove('menu-commute')
  overlay.classList.remove('overlay-on')
  menu_close()
})

mobile.addEventListener('change', (event) => {
  console.log(event.matches)
})

/* ---------------------SLIDER-------------------- */

const sliderViewport = document.querySelector('.slider-viewport')
const circles = document.querySelectorAll('.circles')

const autoplay = Autoplay({
  delay: 7000,
  stopOnInteraction: false
})
const embla = EmblaCarousel(
  sliderViewport,
  { loop: true },
  [autoplay]
)
const updateCircles = () => {
  const index = embla.selectedScrollSnap()
  circles.forEach((circles, i) => {
    if (i === index) {
      circles.classList.add('active')
    } else circles.classList.remove('active')
  })
}
circles.forEach((circle, i) => {
  circle.addEventListener('click', () => {
    embla.scrollTo(i)
  }
  )
})
updateCircles()

embla.on('select', updateCircles)

/* -------------------------------------PRODUCTS------------------------------------- */
/* --------------List products------------------------ */
const base = import.meta.env.BASE_URL
const listProducts = [
  {
    id: 1,
    name: 'Dog feed by Purina',
    price: 17.30,
    image: `${base}Products/dog_feed.webp`,
    sizes: ['1.5 lbs', '3 lbs', '4.5 lbs'],
    pet: 'dog',
    category: 'feed'
  },
  {
    id: 2,
    name: 'Dog feed by Velpet',
    price: 17.30,
    image: `${base}Products/dog_feed2.webp`,
    sizes: ['1.5 lbs', '3 lbs', '4.5 lbs'],
    pet: 'dog',
    category: 'feed'
  },
  {
    id: 3,
    name: 'Cat feed by Velpet',
    price: 19.10,
    image: `${base}Products/cat_feed.webp`,
    sizes: ['1.5 lbs', '3 lbs', '4.5 lbs'],
    pet: 'cat',
    category: 'feed'
  },
  {
    id: 4,
    name: 'Automatic toy for cats',
    price: 14.50,
    image: `${base}Products/cat-toy.webp`,
    sizes: ['babys', 'middle-child', 'adults'],
    pet: 'cat',
    category: 'toys'
  },
  {
    id: 5,
    name: 'Barkies',
    price: 5.90,
    image: `${base}Products/dog-toy.webp`,
    sizes: ['babys', 'middle-child', 'adults'],
    pet: 'dog',
    category: 'toys'
  },
  {
    id: 6,
    name: 'Interactive ball for dogs',
    price: 19.10,
    image: `${base}Products/dog-toy2.webp`,
    sizes: ['blue', 'gray'],
    pet: 'dog',
    category: 'toys'
  },
  {
    id: 7,
    name: 'Slow-feeder bowl',
    price: 23.25,
    image: `${base}Products/dog-plate.webp`,
    sizes: ['only dish', 'dish+carpet'],
    pet: 'dog',
    category: 'bowls'
  },
  {
    id: 8,
    name: 'Cat food bowl',
    price: 20.13,
    image: `${base}Products/cat-plate.webp`,
    sizes: ['silver', 'black', 'white'],
    pet: 'cat',
    category: 'bowls'
  },
  {
    id: 9,
    name: 'Bed for dogs',
    price: 24.10,
    image: `${base}Products/dog-bed.webp`,
    sizes: ['babys', 'middle-child', 'adults'],
    pet: 'dog',
    category: 'beds'
  },
  {
    id: 10,
    name: 'Bed for cats',
    price: 23.50,
    image: `${base}Products/cat-bed.webp`,
    sizes: ['babys', 'middle-child', 'adults'],
    pet: 'cat',
    category: 'beds'
  },
  {
    id: 11,
    name: 'Clothe for cats',
    price: 8.20,
    image: `${base}Products/cat-clothes.webp`,
    sizes: ['babys', 'middle-child', 'adults'],
    pet: 'cat',
    category: 'clothes'
  },
  {
    id: 12,
    name: 'Clothe for dogs',
    price: 9.40,
    image: `${base}Products/dog-clothes.webp`,
    sizes: ['babys', 'middle-child', 'adults'],
    pet: 'dog',
    category: 'clothes'
  },
  {
    id: 13,
    name: 'Cat litter',
    price: 16.60,
    image: `${base}Products/cat-litter.webp`,
    sizes: ['1 lbs', '2 lbs', '3 lbs'],
    pet: 'cat',
    category: 'litter'
  }
]

const productsViewport = document.querySelector('.product-viewport')
let productsEmbla = null

const updateProductsCarousel = () => {
  if (mobile.matches) {
    if (productsEmbla) {
      productsEmbla.destroy()
    }
    productsEmbla = EmblaCarousel(productsViewport, {
      loop: true,
      align: 'start'
    })
  } else {
    if (productsEmbla) {
      productsEmbla.destroy()
      productsEmbla = null
    }
  }
}
mobile.addEventListener('change', () => {
  updateProductsCarousel()
})
const productsContainer = document.querySelector('.products-list')
let cartCount = 0
const carNumber = document.querySelector('.car-number')
const renderProducts = (products) => {
  if (products.length === 0) {
    if (productsEmbla) {
      productsEmbla.destroy()
      productsEmbla = null
    }

    productsContainer.innerHTML = `
    <div class="no-results">
      <span class="material-symbols-outlined">search_off</span>
      <h3>No products found</h3>
      <p>Try another search or category.</p>
    </div>
  `
    return
  }
  productsContainer.innerHTML = ''
  products.forEach((product) => {
    const sizesHTML = product.sizes.map((size) => {
      return `<button class="info">${size}</button>`
    }).join('')

    productsContainer.insertAdjacentHTML('beforeend',
`           <div class="product" data-id="${product.id}">
              <div class="product_img-container">
                <img class="product_img" src="${product.image}" alt="Product" />
              </div>
              <div class="product-information">
                <h3 class="product_name">${product.name}</h3>
                <p class="product_price">$${product.price.toFixed(2)}</p>
                <div class="product-amount">
                  ${sizesHTML}
                </div>
                <div class="product-quantity">
                  <button type="button" class="quantity-minus soldOut">-</button>
                  <span class="quantity-number">1</span>
                  <button type="button" class="quantity-plus">+</button>
                </div>
                <div class="warning-container">
                  <p class="warning">You must select a size</p>
                </div>
                <div class="submit">
                  <button type="button" class="button-submit">
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>`)
  })
  updateProductsCarousel()
}
renderProducts(listProducts)

// -----------FILTERS-----------------
let currentPet = 'all'
let currentCategory = 'all'
let searchTerm = ''
const breadcrumbs = document.querySelector('.breadcrumbs')
const activeFilters = document.querySelector('.active-filters')
const updateFilterContext = () => {
  breadcrumbs.innerHTML = ''
  activeFilters.innerHTML = ''
  let breadcrumbHTML = ''
  const hasFilters =
    currentPet !== 'all' ||
    currentCategory !== 'all' ||
    searchTerm !== ''
  if (hasFilters) {
    breadcrumbHTML += `
      <button class="breadcrumb-home">Home</button>
    `
  }
  if (currentPet !== 'all') {
    breadcrumbHTML += ` <span>›</span> <span>${currentPet}</span>`
  }
  if (currentCategory !== 'all') {
    breadcrumbHTML += ` <span>›</span> <span>${currentCategory}</span>`
  }
  breadcrumbs.innerHTML = breadcrumbHTML
  if (currentPet !== 'all') {
    activeFilters.insertAdjacentHTML(
      'beforeend',
    `<button class="filter-chip" data-remove="pet">
      ${currentPet} ×
    </button>`
    )
  }

  if (currentCategory !== 'all') {
    activeFilters.insertAdjacentHTML(
      'beforeend',
    `<button class="filter-chip" data-remove="category">
      ${currentCategory} ×
    </button>`
    )
  }
}
breadcrumbs.addEventListener('click', (event) => {
  if (event.target.classList.contains('breadcrumb-home')) {
    currentPet = 'all'
    currentCategory = 'all'
    searchTerm = ''
    searcher.value = ''
    applyFilters()
    document.querySelector('.products').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
})

const applyFilters = () => {
  const filteredProducts = listProducts.filter((product) => {
    const matchesPet =
      currentPet === 'all' || product.pet === currentPet

    const matchesCategory =
      currentCategory === 'all' || product.category === currentCategory

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm)

    return matchesPet && matchesCategory && matchesSearch
  })

  renderProducts(filteredProducts)
  updateFilterContext()
}

dog.addEventListener('click', (event) => {
  currentPet = 'dog'
  currentCategory = event.target.dataset.category || 'all'
  applyFilters()
})

cat.addEventListener('click', (event) => {
  currentPet = 'cat'
  currentCategory = event.target.dataset.category || 'all'
  applyFilters()
})

const searchForm = document.querySelector('.search-form')
const searcher = document.querySelector('.searcher')
// eslint-disable-next-line camelcase

searchForm.addEventListener('submit', (event) => {
  event.preventDefault()
  searchTerm = searcher.value.toLowerCase().trim()
  applyFilters()
})
activeFilters.addEventListener('click', (event) => {
  const chip = event.target.closest('.filter-chip')
  if (!chip) return

  const type = chip.dataset.remove

  if (type === 'pet') {
    currentPet = 'all'
    currentCategory = 'all'
  }

  if (type === 'category') {
    currentCategory = 'all'
  }

  applyFilters()
})

const productsSection = document.querySelector('.products')
const needsFilters = document.querySelector('.needs-filters')
needsFilters.addEventListener('click', (event) => {
  const needcontainer = event.target.closest('.need')
  const button = needcontainer.querySelector('.need-button')
  if (event.target.classList.contains('need-button')) {
    currentPet = button.dataset.pet
    currentCategory = button.dataset.category || 'all'
    applyFilters()

    productsSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
})
/* -------------------List products ------------------- */
const cartValue = document.querySelector('.cart-total-value')
const updateCartTotal = (sign) => {
  const prices = shoppingElements.querySelectorAll('.shop-price_product')
  let total = 0
  prices.forEach((price) => {
    total += Number(price.textContent.replace('$', ''))
  })

  cartValue.textContent = `$${total.toFixed(2)}`
}
productsContainer.addEventListener('click', (event) => {
  const productCard = event.target.closest('.product')
  if (!productCard) return
  const qminus = productCard.querySelector('.quantity-minus')
  const qplus = productCard.querySelector('.quantity-plus')
  const qnumber = productCard.querySelector('.quantity-number')
  let quantity = Number(qnumber.textContent)
  // const add = productCard.querySelectorAll('.button-submit')
  if (event.target.classList.contains('quantity-minus') && quantity > 1) {
    quantity--
    qnumber.textContent = quantity
  }

  if (event.target.classList.contains('quantity-plus') && quantity < 7) {
    quantity++
    qnumber.textContent = quantity
  }
  if (quantity === 1) {
    qminus.classList.add('soldOut')
  } else qminus.classList.remove('soldOut')

  if (quantity === 7) {
    qplus.classList.add('soldOut')
  } else qplus.classList.remove('soldOut')

  // Sizes part
  if (event.target.classList.contains('info')) {
    const size = productCard.querySelectorAll('.info')
    const warning = productCard.querySelector('.warning')
    size.forEach((sizeButton) => {
      sizeButton.classList.remove('info-selector')
    })
    event.target.classList.add('info-selector')
    warning.classList.remove('warning-active')
  }

  // Add to the shopping car part:
  const addButton = event.target.closest('.button-submit')
  if (addButton) {
    event.stopPropagation()
    const product = productCard.querySelector('.product_name')
    const price = productCard.querySelector('.product_price')
    const extinfo = productCard.querySelector('.info-selector')
    const warning = productCard.querySelector('.warning')
    const productName = product.textContent
    const productPrice = price.textContent
    const numericPrice = Number(productPrice.replace('$', ''))
    const img = productCard.querySelector('.product_img')
    const productImg = img.src
    console.log(productImg)
    const changecarNumber = () => {
      cartCount++
      carNumber.textContent = cartCount
    }
    const resetProduct = (product) => {
      const selectedSize = product.querySelector('.info-selector')
      if (selectedSize) {
        selectedSize.classList.remove('info-selector')
      }
    }
    const showCart = () => {
      shoppingElements.classList.add('appears')
      setTimeout(() => {
        shoppingElements.classList.remove('appears')
      }, 3000)
    }

    if (extinfo === null) {
      warning.classList.add('warning-active')
    } else {
      warning.classList.remove('warning-active')
      const productExtraInfo = extinfo.textContent
      shoppingElements.insertAdjacentHTML('beforeend', `<li class="shop-element">
                <img src="${productImg}" class="shop-img" alt="Product-added" />
                <div class="shop-info">
                  <h3 class="shop-name_product">${productName}</h3>
                  <div class="shop-price-info">
                  <p class="shop-price_product" data-price="${numericPrice}">${(numericPrice * Number(qnumber.textContent)).toFixed(2)}$</p>
                  <p class="shop-extraInfo">${productExtraInfo}</p>
                  </div>
                  <div class="product-quantity">
                    <button type="button" class="quantity-minus">-</button>
                    <span class="quantity-number">${qnumber.textContent}</span>
                    <button type="button" class="quantity-plus">+</button>
                  </div>
                  <button
                    class="material-symbols-outlined profile-icons shop-delete"
                  >
                    Delete
                  </button>
              </li>`)
      changecarNumber()
      resetProduct(productCard)
      showCart()
      updateCartTotal()
    }
  }
})

/* ----------------SHOPPING CAR--------------- */
/* -----CarDecoration--- */
const shoppingCar = document.querySelector('.shopping-car')
const shoppingElements = document.querySelector('.shopping_elements')
// eslint-disable-next-line no-unused-vars

const changeShoppingCar = () => {
  shoppingCar.addEventListener('click', () => {
    shoppingElements.classList.add('appears')
  })
  document.addEventListener('click', (event) => {
    if (!shoppingElements.contains(event.target) && !shoppingCar.contains(event.target)) {
      shoppingElements.classList.remove('appears')
    }
  })
}

changeShoppingCar()

/* ---car-add----   */
shoppingElements.addEventListener('click', (event) => {
  const control = event.target.closest('.product-quantity')
  const deleteControl = event.target.closest('.shop-element')
  const multiPrice = deleteControl.querySelector('.shop-price_product')
  const originalPrice = Number(multiPrice.dataset.price)
  if (control !== null) {
    const number = control.querySelector('.quantity-number')
    let numberIncreased = Number(number.textContent)
    if (event.target.classList.contains('quantity-plus') && numberIncreased < 7) {
      numberIncreased++
      number.textContent = numberIncreased
      multiPrice.textContent = `$${(originalPrice * numberIncreased).toFixed(2)}`
      updateCartTotal()
    } else if (event.target.classList.contains('quantity-minus') && numberIncreased > 1) {
      numberIncreased--
      number.textContent = numberIncreased
      multiPrice.textContent = `$${(originalPrice * numberIncreased).toFixed(2)}`
      updateCartTotal()
    }
  } else {
    // const deleteButton = deleteControl.querySelector('.shop-delete')
    if (event.target.classList.contains('shop-delete')) {
      deleteControl.remove()
      cartCount--
      carNumber.textContent = cartCount
      updateCartTotal()
    }
  }
}
)

/* -------------ABOUT ME ANIMATION PART------------- */
