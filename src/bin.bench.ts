import { $ } from 'execa'
import { beforeAll, describe, it } from 'vitest'

describe('bin', () => {
	beforeAll(async () => {
		await $`yarn build`
		await $`chmod +x dist/bin.js`
	})

	it('bin', async ({ bench }) => {
		await bench('bin', async () => {
			await $`./dist/bin.js`
		}).run()
	})
})
