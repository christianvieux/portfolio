import assert from 'node:assert/strict'
import test from 'node:test'
import { GET } from '../src/app/api/project-status/route.js'
import {
    projects,
    projectStatusEndpoint,
} from '../src/app/data/projectsContent.js'

test('the catalog keeps interactive demos together in development order', () => {
    assert.deepEqual(
        projects.map(({ id }) => id),
        [
            'trackfusionweb',
            'recipes',
            'chapterlist',
            'quotefolio',
            'project-hosting-manager',
            'appcheck',
            'company-website',
            'file-sharing',
            'landscaper-game',
        'video-game-library',
        'when-trees-attack',
        'space-station-escape',
        ]
    )
})

test('status reads use one fixed credential-free batch and preserve upstream states', async (t) => {
    const entries = [{ project: 'chapterlist', state: 'online' }]
    const fetch = t.mock.method(globalThis, 'fetch', (url, options) => {
        assert.equal(url.origin + url.pathname, projectStatusEndpoint)
        assert.deepEqual(url.searchParams.get('ids').split(',').sort(), [
            'chapterlist',
            'famous-quotes',
            'recipe-app',
        ])
        assert.equal(options.cache, 'no-store')
        assert.equal(options.credentials, 'omit')
        assert.equal(options.redirect, 'error')
        assert.equal(options.method ?? 'GET', 'GET')
        return Response.json({ projects: entries })
    })
    const result = await GET()
    assert.equal(fetch.mock.callCount(), 1)
    assert.equal(result.headers.get('cache-control'), 'no-store')
    assert.deepEqual(await result.json(), { projects: entries })
})

test('upstream failure or a malformed batch returns an uncached service error', async (t) => {
    const fetch = t.mock.method(globalThis, 'fetch')
    for (const upstream of [
        new Response(null, { status: 503 }),
        Response.json({}),
    ]) {
        fetch.mock.mockImplementation(() => upstream)
        const result = await GET()
        assert.equal(result.status, 503)
        assert.equal(result.headers.get('cache-control'), 'no-store')
    }
})
