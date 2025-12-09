export function createCards(data) {
  const cardContainer = document.getElementById('cards-list')

  data.forEach((item) => {
    const newCard = createCard(item)
    cardContainer.appendChild(newCard)
  })
}
function createCard(item) {
  const card = document.createElement('div')
  card.classList.add('card')

  const img = document.createElement('img')
  img.src = `/assets/images/${item.image}`
  img.alt = item.title
  img.classList.add('card__img')

  const cardContent = document.createElement('div')
  cardContent.classList.add('card__content')

  const badge = document.createElement('div')
  badge.classList.add('card__badge')
  badge.textContent = item.badge
  badge.style.backgroundColor = item.color

  const title = document.createElement('h3')
  title.textContent = item.title
  title.classList.add('card__title')

  const price = document.createElement('span')
  price.textContent = `$${item.price}`
  price.classList.add('card__price')

  const description = document.createElement('p')
  description.textContent = `| ${item.description}`
  description.classList.add('card__description')

  const div = document.createElement('div')
  div.classList.add('card__price-description')
  div.appendChild(price)
  div.appendChild(description)

  cardContent.appendChild(badge)
  cardContent.appendChild(title)
  cardContent.appendChild(div)

  card.appendChild(img)
  card.appendChild(cardContent)

  return card
}
