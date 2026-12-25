import { computed, useState } from '#imports'
import { useRoute, useRouter } from 'vue-router'
import portfolio from '@/localData/portfolio'

/**
 * Manages the selected reference project for contextual contact CTAs.
 */
export function useContactReference() {
    const route = useRoute()
    const router = useRouter()
    const referenceSlug = useState('contact-reference-slug', () => null)

    const activeSlug = computed(() => {
        const queryRef = typeof route.query?.ref === 'string' ? route.query.ref : null
        return referenceSlug.value || queryRef
    })

    const referencedProject = computed(() => {
        if (!activeSlug.value) return null
        return portfolio.find((project) => project.slug === activeSlug.value) || null
    })

    function setContactReference(slug) {
        const isValid = portfolio.some((project) => project.slug === slug)
        if (!isValid) return
        referenceSlug.value = slug
    }

    function clearContactReference() {
        referenceSlug.value = null
        if (route.query?.ref) {
            const rest = Object.fromEntries(
                Object.entries(route.query).filter(([key]) => key !== 'ref')
            )
            router.replace({ query: rest })
        }
    }

    return {
        referencedProject,
        setContactReference,
        clearContactReference
    }
}
