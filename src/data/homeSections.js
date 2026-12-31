import { countries } from './countries.js'
import { internationalResources } from './internationalResources.js'

const unitedStates = countries.find((c) => c.slug === 'united-states')
const canada = countries.find((c) => c.slug === 'canada')
const brazil = countries.find((c) => c.slug === 'brazil')
const germany = countries.find((c) => c.slug === 'germany')
const switzerland = countries.find((c) => c.slug === 'switzerland')

export const homeSections = [
  { title: unitedStates.name, slug: unitedStates.slug, code: unitedStates.code, resources: unitedStates.resources },
  { title: canada.name, slug: canada.slug, code: canada.code, resources: canada.resources },
  { title: brazil.name, slug: brazil.slug, code: brazil.code, resources: brazil.resources },
  { title: germany.name, slug: germany.slug, code: germany.code, resources: germany.resources },
  { title: switzerland.name, slug: switzerland.slug, code: switzerland.code, resources: switzerland.resources},
  { title: 'International', resources: internationalResources }
]
