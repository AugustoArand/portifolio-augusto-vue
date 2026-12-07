import { computed } from 'vue'
import { defaultData } from '../data/portfolioData.js'

// ── Imports de imagens de projetos ───────────────────────────────────────────
import maptyImage from '../assets/pics/mapty.PNG'
import pigGameImage from '../assets/pics/pig-game.PNG'
import guessNumberImage from '../assets/pics/guess-my-number.PNG'
import airBnbDemoImage from '../assets/pics/airbnb-demo.PNG'
import simuladorBancoImage from '../assets/pics/simulador-banco.png'
import motoConsultorImage from '../assets/pics/fastify-project.png'
import sistemaCondominioImage from '../assets/pics/cond-agend.png'
import blocoNotasImage from '../assets/pics/bloco-de-notas.png'
import tattoPortifolioImage from '../assets/pics/estudio-tatto.png'
import appCond01 from '../assets/pics/app-condominio/app-cond-01.png'
import appCond02 from '../assets/pics/app-condominio/app-cond-02.png'
import appCond03 from '../assets/pics/app-condominio/app-cond-03.png'
import appCond04 from '../assets/pics/app-condominio/app-cond-04.png'
import webCond01 from '../assets/pics/web-condominio/web-condominio-01.png'
import webCond02 from '../assets/pics/web-condominio/web-condominio-02.png'
import webCond03 from '../assets/pics/web-condominio/web-condominio-03.png'
import webCond04 from '../assets/pics/web-condominio/web-condominio-04.png'
import exerc01 from '../assets/pics/gerenciamento-exercicios/exerc-01.png'
import exerc02 from '../assets/pics/gerenciamento-exercicios/exerc-02.png'
import nexus01 from '../assets/pics/nexus-notes/nexus-01.png'
import nexus02 from '../assets/pics/nexus-notes/nexus-02.png'
import nexus04 from '../assets/pics/nexus-notes/nexus-04.png'
import nexus05 from '../assets/pics/nexus-notes/nexus-05.png'
import nexus06 from '../assets/pics/nexus-notes/nexus-06.png'
import nexus07 from '../assets/pics/nexus-notes/nexus-07.png'
import nexus08 from '../assets/pics/nexus-notes/nexus-08.png'
import nexus09 from '../assets/pics/nexus-notes/nexus-09.png'

// ── Imports de ícones de stacks ──────────────────────────────────────────────
import vueIcon from '../assets/pics/vue.png'
import reactIcon from '../assets/pics/react.png'
import nodeIcon from '../assets/pics/node.png'
import rubyIcon from '../assets/pics/ruby.png'
import javascriptIcon from '../assets/pics/JS.jpg'
import robotIcon from '../assets/pics/robotframework.png'
import cypressIcon from '../assets/pics/cypress.png'
import postgresIcon from '../assets/pics/postgres.jpg'
import mongoIcon from '../assets/pics/mongodb.jpg'
import postmanIcon from '../assets/pics/postman.png'
import jmeterIcon from '../assets/pics/jmeter.png'
import jiraIcon from '../assets/pics/jira.png'
import gitHubIcon from '../assets/pics/github-logo.png'
import grafanaIcon from '../assets/pics/grafana-icon.png'
import redisIcon from '../assets/pics/Redis-Logo.png'
import playwrightIcon from '../assets/pics/playwright-logo.png'
import openshiftIcon from '../assets/pics/openshift.svg'
import argocdIcon from '../assets/pics/argocd.svg'
import azureIcon from '../assets/pics/azure.svg'
import linuxIcon from '../assets/pics/linux.svg'
import zabbixIcon from '../assets/pics/zabbix.svg'

// ── Mapas de resolução ────────────────────────────────────────────────────────
export const imageMap = {
  sistemaCondominio: sistemaCondominioImage,
  mapty: maptyImage,
  motoConsultor: motoConsultorImage,
  pigGame: pigGameImage,
  guessNumber: guessNumberImage,
  airBnbDemo: airBnbDemoImage,
  simuladorBanco: simuladorBancoImage,
  blocoNotas: blocoNotasImage,
  tattoPortifolio: tattoPortifolioImage,
  appCond01: appCond01,
}

export const galleryMap = {
  appCondominio: [appCond01, appCond02, appCond03, appCond04],
  webCondominio: [webCond01, webCond02, webCond03, webCond04],
  gerenciamentoExercicios: [exerc01, exerc02],
  nexusNotes: [nexus01, nexus02, nexus04, nexus05, nexus06, nexus07, nexus08, nexus09],
}

export const iconMap = {
  vue: vueIcon,
  react: reactIcon,
  node: nodeIcon,
  ruby: rubyIcon,
  javascript: javascriptIcon,
  robot: robotIcon,
  cypress: cypressIcon,
  postgres: postgresIcon,
  mongo: mongoIcon,
  postman: postmanIcon,
  jmeter: jmeterIcon,
  jira: jiraIcon,
  github: gitHubIcon,
  grafana: grafanaIcon,
  redis: redisIcon,
  playwright: playwrightIcon,
  openshift: openshiftIcon,
  argocd: argocdIcon,
  azure: azureIcon,
  linux: linuxIcon,
  zabbix: zabbixIcon,
}

// ── Estado (estático, vindo de src/data/portfolioData.js) ─────────────────────
const state = defaultData

// ── Dados resolvidos (com imagens/ícones reais) ───────────────────────────────
const portfolioData = computed(() => ({
  about: state.about,
  projects: (state.projects || []).map((p) => ({
    ...p,
    image: p.imageUrl || imageMap[p.imageKey] || '',
    gallery: (p.gallery && p.gallery.length > 0) ? p.gallery : (p.galleryKey ? galleryMap[p.galleryKey] : undefined),
  })),
  stacks: (state.stacks || []).map((g) => ({
    ...g,
    stacks: (g.stacks || []).map((s) => ({
      ...s,
      icon: s.iconUrl || iconMap[s.iconKey] || '',
    })),
  })),
  articles: state.articles,
  wikis: state.wikis || [],
  contact: state.contact,
}))

// ── Composable exportado ──────────────────────────────────────────────────────
export function usePortfolioData() {
  return { portfolioData, imageMap, iconMap }
}
