export function filterCards(list) {
  list.addEventListener('click', (event) => {
    if (event.target.classList.contains('menu__item')) {
      const selectedCategory = event.target.textContent
      const menuItems = document.querySelectorAll('.menu__item')
      menuItems.forEach((item) => {
        item.classList.remove('active')
      })
      event.target.classList.add('active')
      filter(selectedCategory)
    }
  })
}
function filter(category) {
  const cards = document.querySelectorAll('.card')
  cards.forEach((card) => {
    const badge = card.querySelector('.card__badge').textContent
    console.log('category', category)
    if (category.includes('All') || category.includes(badge)) {
      card.style.display = 'block'
    } else {
      card.style.display = 'none'
    }
  })
}
