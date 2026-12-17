import '../scss/styles.css'

const menuToggle = document.querySelector('.menu-toggle')
const primaryNav = document.querySelector('.primary-nav')

menuToggle?.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true'
  menuToggle.setAttribute('aria-expanded', String(!isExpanded))
  menuToggle.setAttribute('aria-label', isExpanded ? '開啟導覽選單' : '關閉導覽選單')
  primaryNav?.classList.toggle('is-open', !isExpanded)
})

primaryNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false')
    menuToggle?.setAttribute('aria-label', '開啟導覽選單')
    primaryNav.classList.remove('is-open')
  })
})

const dayTabs = document.querySelectorAll('.day-tab')
const agendaPanels = document.querySelectorAll('.agenda-panel')

dayTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const selectedDay = tab.dataset.day

    dayTabs.forEach((dayTab) => {
      const isSelected = dayTab === tab
      dayTab.classList.toggle('is-active', isSelected)
      dayTab.setAttribute('aria-selected', String(isSelected))
      dayTab.tabIndex = isSelected ? 0 : -1
    })

    agendaPanels.forEach((panel) => {
      const isSelected = panel.id === selectedDay
      panel.hidden = !isSelected
      panel.classList.toggle('is-active', isSelected)
    })
  })

  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    const tabs = [...dayTabs]
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const nextTab = tabs[(tabs.indexOf(tab) + direction + tabs.length) % tabs.length]
    nextTab.focus()
    nextTab.click()
  })
})

const signupForm = document.querySelector('#signup-form')
const formMessage = document.querySelector('#form-message')

signupForm?.addEventListener('submit', (event) => {
  event.preventDefault()
  if (!signupForm.reportValidity()) return

  const name = new FormData(signupForm).get('name')?.toString().trim()
  if (formMessage) {
    formMessage.textContent = `謝謝你，${name}！早鳥報名開放時，我們會通知你。`
  }
  signupForm.reset()
})
