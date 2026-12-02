const curryWorkId = 'fa04f7ad-fd13-4a29-b5a8-07666aa204aa'

export function mountBasketball(section, { openReplay }) {
  const button = section.querySelector('.basketball-film')
  const poster = button.querySelector('img')
  const links = [...document.querySelectorAll('a[href="#basketball"]')]
  let current = null

  function validUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return ''
    try {
      const url = new URL(value, location.origin)
      return url.origin === location.origin || url.protocol === 'https:' ? url.href : ''
    } catch { return '' }
  }
  button.addEventListener('click', () => {
    if (current) openReplay(current, button)
  })
  return {
    setWorks(works) {
      current = works.find(work => work.id === curryWorkId && work.published !== false && validUrl(work.video)) || null
      section.hidden = !current
      for (const link of links) link.hidden = !current
      if (!current) return
      const title = current.title || '库里的一段发言'
      button.setAttribute('aria-label', `播放${title}`)
      poster.src = validUrl(current.poster) || '/media/curry-speech.webp'
      section.querySelector('.basketball-feature figcaption > span').textContent = title
      // 初始收藏片段标记时长；后台更换为其他视频后不沿用旧时长。
      section.querySelector('time').hidden = new URL(validUrl(current.video)).pathname !== '/media/curry-speech.mp4'
    },
  }
}
