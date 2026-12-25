const STACK_ALIASES = {
    'react.js / react native': 'react',
    'react.js | react native': 'react',
    'react.js': 'react',
    'react': 'react',
    'tailwind css': 'tailwind',
    'postgresql': 'postgresql',
    'html': 'html',
    'html 5': 'html',
    'css': 'css',
    'css 3': 'css',
    'google play store': 'play store',
    'codex | chatgpt': 'chatgpt'
}

const PORTFOLIO_TECH_LABELS = [
    { match: (lower) => lower.includes('react'), label: 'React' },
    { match: (lower) => lower.includes('vue') && lower.includes('nuxt'), label: 'Nuxt' },
    { match: (lower) => lower.includes('vue'), label: 'Vue' },
    { match: (lower) => lower.includes('next'), label: 'Next' },
    { match: (lower) => lower.includes('flutter'), label: 'Flutter' },
    { match: (lower) => lower.includes('tailwind'), label: 'Tailwind' },
    { match: (lower) => lower.includes('vite'), label: 'Vite' },
    { match: (lower) => lower.includes('supabase'), label: 'Supabase' },
    { match: (lower) => lower.includes('firebase'), label: 'Firebase' },
    { match: (lower) => lower.includes('html') || lower.includes('css'), label: 'HTML/CSS' },
    { match: (lower) => lower.includes('javascript'), label: 'JavaScript' },
    { match: (lower) => lower.includes('typescript'), label: 'TypeScript' },
    { match: (lower) => lower.includes('sql') || lower.includes('postgres'), label: 'PostgreSQL' },
    { match: (lower) => lower.includes('expo'), label: 'Expo' },
    { match: (lower) => lower.includes('vitest'), label: 'Vitest' },
    { match: (lower) => lower.includes('playwright'), label: 'Playwright' },
    { match: (lower) => lower.includes('jest'), label: 'Jest' },
    { match: (lower) => lower.includes('node.js') || lower.includes('nodejs'), label: 'Node.js' },
    { match: (lower) => lower.includes('java'), label: 'Java' },
    { match: (lower) => lower.includes('github'), label: 'GitHub' },
    { match: (lower) => lower.includes('git'), label: 'Git' },
    { match: (lower) => lower.includes('canva'), label: 'Canva' },
    { match: (lower) => lower.includes('chatgpt') || lower.includes('codex'), label: 'ChatGPT' },
    { match: (lower) => lower.includes('play store'), label: 'Play Store' }
]

/**
 * Normalizes a technology/stack name for reliable cross-project comparison.
 * @param {string} name
 * @returns {string}
 */
export function normalizeStackName(name) {
    if (typeof name !== 'string') return ''
    const trimmed = name.trim().toLowerCase()
    return STACK_ALIASES[trimmed] || trimmed
}

/**
 * Normalizes a technology/stack name to its canonical portfolio filter label.
 * @param {string} name
 * @returns {string}
 */
export function normalizePortfolioTech(name) {
    if (typeof name !== 'string') return ''
    const lower = name.trim().toLowerCase()
    const found = PORTFOLIO_TECH_LABELS.find((item) => item.match(lower))
    return found ? found.label : name.trim()
}

/**
 * Returns the circular previous and next projects for a given project slug.
 * @param {Array<Object>} projects
 * @param {string} currentSlug
 * @returns {{ previous: Object|null, next: Object|null }}
 */
export function getAdjacentProjects(projects, currentSlug) {
    if (!Array.isArray(projects) || projects.length <= 1 || !currentSlug) {
        return { previous: null, next: null }
    }

    const currentIndex = projects.findIndex((project) => project.slug === currentSlug)
    if (currentIndex === -1) {
        return { previous: null, next: null }
    }

    const previousIndex = (currentIndex - 1 + projects.length) % projects.length
    const nextIndex = (currentIndex + 1) % projects.length

    return {
        previous: projects[previousIndex],
        next: projects[nextIndex]
    }
}

/**
 * Selects up to `limit` related projects ordered by shared tags and stacks.
 * @param {Array<Object>} projects
 * @param {Object} currentProject
 * @param {number} limit
 * @returns {Array<{ project: Object, score: number, sharedTags: Array<string>, sharedStacks: number }>}
 */
export function getRelatedProjects(projects, currentProject, limit = 3) {
    if (!Array.isArray(projects) || !currentProject || !currentProject.slug) {
        return []
    }

    const currentTags = new Set(Array.isArray(currentProject.tags) ? currentProject.tags : [])
    const currentStacks = new Set(
        (Array.isArray(currentProject.stacks) ? currentProject.stacks : [])
            .map((stack) => normalizeStackName(stack?.name))
            .filter(Boolean)
    )

    const candidates = []

    projects.forEach((candidate, index) => {
        if (!candidate || candidate.slug === currentProject.slug) return

        const candidateTags = Array.isArray(candidate.tags) ? candidate.tags : []
        const sharedTags = candidateTags.filter((tag) => currentTags.has(tag))

        const candidateStacks = new Set(
            (Array.isArray(candidate.stacks) ? candidate.stacks : [])
                .map((stack) => normalizeStackName(stack?.name))
                .filter(Boolean)
        )

        let sharedStacks = 0
        candidateStacks.forEach((stackName) => {
            if (currentStacks.has(stackName)) {
                sharedStacks++
            }
        })

        // Weight domain/category tags higher than shared stack tools
        const score = sharedTags.length * 3 + sharedStacks * 2

        candidates.push({
            project: candidate,
            score,
            sharedTags,
            sharedStacks,
            originalIndex: index
        })
    })

    candidates.sort((a, b) => {
        if (b.score !== a.score) {
            return b.score - a.score
        }
        return a.originalIndex - b.originalIndex
    })

    return candidates.slice(0, limit).map(({ project, score, sharedTags, sharedStacks }) => ({
        project,
        score,
        sharedTags,
        sharedStacks
    }))
}
