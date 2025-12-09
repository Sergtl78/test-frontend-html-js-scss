import { MENU } from './constants/menu.js'
import { DATA } from './constants/data.js'
import { createMenu } from './menu/create-menu.js'
import { createCards } from './cards/create-card.js'
import { filterCards } from './cards/filter-cards.js'
import { searchCards } from './cards/search-cards.js'

const list = createMenu(MENU)

createCards(DATA)

filterCards(list)

searchCards()
