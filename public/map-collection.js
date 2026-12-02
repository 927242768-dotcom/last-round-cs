const entries = [...document.querySelectorAll('[data-map-view]')]
const dialog = document.querySelector('#map-image-dialog')
const image = document.querySelector('#map-image-full')
const title = document.querySelector('#map-image-title')
let selected = 0
let returnTo = null

function show(index) {
  selected = (index + entries.length) % entries.length
  const entry = entries[selected]
  image.src = entry.href
  image.alt = entry.querySelector('img').alt
  title.textContent = entry.dataset.mapName
}

for (const [index, entry] of entries.entries()) {
  entry.addEventListener('click', (event) => {
    // 保留在新标签打开图片、复制链接等浏览器原生操作。
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    returnTo = entry
    show(index)
    dialog.showModal()
  })
}
for (const button of dialog.querySelectorAll('[data-map-step]')) {
  button.addEventListener('click', () => show(selected + Number(button.dataset.mapStep)))
}
dialog.querySelector('.map-image-close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close() })
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    show(selected + (event.key === 'ArrowRight' ? 1 : -1))
  }
})
dialog.addEventListener('close', () => {
  image.removeAttribute('src')
  returnTo?.focus({ preventScroll: true })
  returnTo = null
})
