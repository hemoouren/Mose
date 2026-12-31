import worker from './dist/server/index.js'
import { writeFileSync } from 'node:fs'

const response = await worker.fetch(new Request('https://mose.lol/'))
if (!response.ok) throw Error('Could not generate the offline gallery')
writeFileSync('dist/Mose-preview.html',await response.text())
