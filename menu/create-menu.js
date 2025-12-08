export function createMenu(menu) {
  const container = document.getElementById('navigation')
  const list = document.createElement('ul')
  list.classList.add('menu')
  menu.forEach((item) => {
    const li = document.createElement('li')

    const span = document.createElement('sup')

    span.textContent = item.num
    span.classList.add('menu__item-num')

    li.textContent = item.title
    li.appendChild(span)
    if (item.id === 1) {
      li.classList.add('active')
    }
    li.classList.add('menu__item')
    list.appendChild(li)
  })
  container.appendChild(list)
  return list
}
