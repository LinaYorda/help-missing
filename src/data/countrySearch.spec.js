import { describe, it, expect } from 'vitest'
import { searchCountries } from './countrySearch.js'
import { countries } from './countries.js'
import { countryAliases } from './countryAliases.js'

describe('searchCountries', () => {
  it('matches a lowercase substring of the country name', () => {
    const results = searchCountries('ger', countries, countryAliases)
    expect(results.map((r) => r.slug)).toEqual(['germany'])
    expect(results[0].resourceName).toBeUndefined()
  })

  it('ignores case', () => {
    const results = searchCountries('GERMANY', countries, countryAliases)
    expect(results.map((r) => r.slug)).toEqual(['germany'])
  })

  it('matches another name for the country', () => {
    const results = searchCountries('Deutschland', countries, countryAliases)
    expect(results.map((r) => r.slug)).toEqual(['germany'])
  })

  it('matches a resource name and reports which resource matched', () => {
    const results = searchCountries('NamUs', countries, countryAliases)
    expect(results).toHaveLength(1)
    expect(results[0].slug).toBe('united-states')
    expect(results[0].resourceName).toContain('NamUs')
  })

  it('returns no results for a word that matches nothing', () => {
    const results = searchCountries('zzzznotacountry', countries, countryAliases)
    expect(results).toEqual([])
  })

  it('returns no results for an empty or blank query', () => {
    expect(searchCountries('', countries, countryAliases)).toEqual([])
    expect(searchCountries('   ', countries, countryAliases)).toEqual([])
  })
})
