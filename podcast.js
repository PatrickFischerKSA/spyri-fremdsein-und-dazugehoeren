import {v as runtime} from './assets/index-DR6OqAjK.js'
const {jsx} = runtime()
const chapters = [[31,'Die Stauffer-Mühle'],[182,'Artur und Squirrel'],[315,'Vergleich'],[385,'Fazit']]

export function Podcast() {
  return jsx('section', {id:'podcast', className:'ws-card', 'aria-labelledby':'podcast-title', children:[
    jsx('p',{className:'ws-label', children:'Podcast mit Julien · 7:11 Min.'}),
    jsx('h4',{id:'podcast-title',className:'ws-h3',children:'Wann fühlt man sich willkommen?'}),
    jsx('p',{children:'Jörli wird wegen seiner Mandoline abgewiesen. Artur ist im Institut von anderen Kindern umgeben und fühlt sich trotzdem allein. Julien fragt, wer den beiden hilft, ihren Platz zu finden.'}),
    jsx('audio',{id:'julien',controls:true,preload:'metadata',src:'./assets/julien.m4a','aria-label':'Fremd sein und dazugehören – Podcast von Julien'}),
    jsx('div',{className:'flex flex-wrap gap-3',children:chapters.map(([seconds,title]) =>
      jsx('button',{type:'button',className:'ws-btn',onClick(){
        const player=document.getElementById('julien')
        player.currentTime=seconds
        player.play().catch(()=>player.focus())
      },children:Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+' · '+title},seconds))}),
    jsx('a',{className:'ws-source',href:'./assets/julien.m4a',download:'Podcast_Julien.m4a',children:'Podcast herunterladen (M4A)'})
  ]})
}
