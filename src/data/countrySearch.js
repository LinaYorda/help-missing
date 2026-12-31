const DIACRITICS = /[\u0300-\u036f]/g

export function normalize(value) {
  return value
    .normalize('NFD')
    .replace(DIACRITICS, '')
    .toLowerCase()
    .trim()
}

export function searchCountries(query, countries, aliases = {}) {
  const normalizedQuery = normalize(query)
  if (!normalizedQuery) return []

  const results = []

  for (const country of countries) {
    const names = [country.name, country.slug, ...(aliases[country.slug] ?? [])]
    const countryMatches = names.some((name) => normalize(name).includes(normalizedQuery))

    if (countryMatches) {
      results.push({ slug: country.slug, name: country.name, code: country.code })
      continue
    }

    const matchedResource = country.resources.find((resource) =>
      normalize(resource.name).includes(normalizedQuery),
    )
    if (matchedResource) {
      results.push({
        slug: country.slug,
        name: country.name,
        code: country.code,
        resourceName: matchedResource.name,
      })
    }
  }

  return results
}
