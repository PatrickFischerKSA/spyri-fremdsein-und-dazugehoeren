import {root, v as jsxRuntime} from './assets/index-DR6OqAjK.js'
const reader = new URLSearchParams(location.search).has('buch')
const {component} = reader ? await import('./assets/_bookId-BIoLJFbI.js') : await import('./assets/routes-DwTXjr6I.js')
root(document.querySelector('#app')).render(jsxRuntime().jsx(component, {}))
if (location.hash) {
  const observer = new MutationObserver(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (target) {
      observer.disconnect()
      window.addEventListener('load', () => target.scrollIntoView(), {once:true})
      target.scrollIntoView()
    }
  })
  observer.observe(document.querySelector('#app'), {childList:true})
}
