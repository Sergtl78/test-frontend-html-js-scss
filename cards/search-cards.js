export function searchCards() {
  const searchInput = document.getElementById('search-input')
  searchInput.addEventListener('input', (event) => {
    const searchTerm = event.target.value.toLowerCase()
    const cards = document.querySelectorAll('.card')
    cards.forEach((card) => {
      const title = card.querySelector('.card__title').textContent.toLowerCase()
      if (title.includes(searchTerm)) {
        card.style.display = 'block'
      } else {
        card.style.display = 'none'
      }
    })
  })
}
