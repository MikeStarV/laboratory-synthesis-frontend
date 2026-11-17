import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { generate } from 'openapi-typescript-codegen'

const endpoint = process.env.LAB6_SWAGGER ?? 'http://127.0.0.1:8014/api/openapi.json'
const response = await fetch(endpoint)
if (!response.ok) throw new Error(`Swagger returned HTTP ${response.status}`)
const specification = await response.json()
const root = '/api/laboratory_syntheses'
const operations = [
  ['get', root, 'listLaboratorySyntheses'],
  ['post', root, 'saveLaboratorySynthesisDraft'],
  ['get', root + '/draft', 'getLaboratorySynthesisDraft'],
  ['get', root + '/feed', 'getLaboratorySynthesisFeed'],
  ['get', root + '/feed/{laboratory_synthesis_id}', 'getLaboratorySynthesisFeedById'],
  ['put', root + '/draft/publication', 'publishLaboratorySynthesis'],
  ['delete', root + '/{laboratory_synthesis_id}', 'removeLaboratorySynthesis'],
  ['post', root + '/{laboratory_synthesis_id}/likes', 'setLaboratorySynthesisLike'],
]

const paths = {}
for (const [method, route, operationId] of operations) {
  const operation = specification.paths[route]?.[method]
  if (!operation) throw new Error(`Missing ${method.toUpperCase()} ${route}`)
  paths[route] ??= {}
  paths[route][method] = { ...operation, operationId, tags: ['LaboratorySyntheses'] }
}
await generate({
  input: { ...specification, paths, servers: [{ url: '' }] },
  output: './src/api/generated',
  httpClient: 'axios',
  useOptions: true,
})
const models = './src/api/generated/models'
for (const name of await readdir(models)) {
  if (!name.endsWith('.ts')) continue
  const file = join(models, name)
  await writeFile(file, (await readFile(file, 'utf8')).trimEnd() + '\n')
}
