<template>
    <div class="project-page">
        <section class="project-page__hero section">
            <div class="container">
                <AppButton class="outline" hasLink="/portfolio">
                    <AppIcon IconName="ph:arrow-left-bold" />
                    {{ $t('common.back_to_portfolio') }}
                </AppButton>
            </div>
        </section>

        <section v-if="project" class="project-page__content section">
            <ProjectDetailContent
                :project="project"
                @select:project="handleSelectProject"
                @contact:similar="handleContactSimilar"
            />
        </section>

        <section v-else class="project-page__not-found section">
            <div class="container">
                <h1>{{ $t('common.project_not_found') }}</h1>
                <AppButton class="primary" hasLink="/portfolio">
                    {{ $t('common.back_to_portfolio') }}
                </AppButton>
            </div>
        </section>

        <HomeContact id="contact" />
    </div>
</template>

<script setup>
import { computed, navigateTo, useI18n, useHead, useLocalePath, useSeoMeta } from '#imports'
import { useRoute, useRouter } from 'vue-router'
import { useContactReference } from '@/composables/useContactReference'

const route = useRoute()
const router = useRouter()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { setContactReference } = useContactReference()

import portfolio from '@/localData/portfolio'

const slug = computed(() => route.params.slug)
const project = computed(() => portfolio.find(p => p.slug === slug.value))

function handleSelectProject(targetSlug) {
    navigateTo(localePath(`/portfolio/${targetSlug}`))
}

function handleContactSimilar(selectedProject) {
    if (!selectedProject?.slug) return
    setContactReference(selectedProject.slug)
    router.replace({ query: { ...route.query, ref: selectedProject.slug } })
    const contactSection = document.querySelector('#contact')
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' })
    }
}

const siteUrl = 'https://carlosnetodev.vercel.app'
// prefix_except_default: pt has no prefix, only other locales do
const projectUrl = computed(() => {
    const path = locale.value === 'pt'
        ? `/portfolio/${slug.value}`
        : `/${locale.value}/portfolio/${slug.value}`
    return `${siteUrl}${path}`
})

const projectJsonLd = computed(() => {
    if (!project.value) return null

    const current = project.value
    const isMobileApp = Boolean(current.app_store_url || current.play_store_url || current.tags?.includes('portfolio.tags.mobile_application'))
    const isSoftware = isMobileApp || Boolean(
        current.live_url
        || current.github_url
        || current.multi_live
        || current.multi_github
        || current.tags?.some((tag) => [
            'portfolio.tags.web_application',
            'portfolio.tags.web_platform',
            'portfolio.tags.desktop_application',
            'portfolio.tags.saas',
            'portfolio.tags.admin_panel',
            'portfolio.tags.landing_page',
            'portfolio.tags.institutional_website'
        ].includes(tag))
    )

    const plainDescription = t(current.description).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
    const tagLabels = (current.tags || []).map((tag) => t(tag))
    const externalUrls = [
        current.live_url,
        current.github_url,
        current.app_store_url,
        current.play_store_url,
        ...(current.multi_live || []).map((item) => item.url),
        ...(current.multi_github || []).map((item) => item.url)
    ].filter((url) => typeof url === 'string' && url.startsWith('http'))

    const schema = {
        '@context': 'https://schema.org',
        '@type': isSoftware ? ['SoftwareApplication', 'CreativeWork'] : 'CreativeWork',
        '@id': `${projectUrl.value}#project`,
        name: t(current.name),
        description: plainDescription.slice(0, 320),
        url: projectUrl.value,
        image: pageImage.value,
        inLanguage: locale.value === 'pt' ? 'pt-BR' : 'en-US',
        author: { '@id': `${siteUrl}/#person` },
        creator: { '@id': `${siteUrl}/#person` },
        keywords: tagLabels.join(', '),
        about: tagLabels
    }

    if (externalUrls.length > 0) {
        schema.sameAs = externalUrls
    }

    if (isSoftware) {
        schema.applicationCategory = isMobileApp ? 'MobileApplication' : 'WebApplication'
        schema.operatingSystem = isMobileApp ? 'iOS, Android' : 'Web'
        if (Array.isArray(current.stacks) && current.stacks.length > 0) {
            schema.softwareRequirements = current.stacks.map((stack) => stack.name).join(', ')
        }
    }

    return schema
})

useHead({
    htmlAttrs: {
        lang: locale
    },
    script: [
        {
            key: 'project-jsonld',
            type: 'application/ld+json',
            children: () => (projectJsonLd.value ? JSON.stringify(projectJsonLd.value) : '')
        }
    ]
})

const pageTitle = computed(() => {
    if (!project.value) return t('seo.title_portfolio')
    return `${t(project.value.name)} — ${t('seo.title_portfolio')}`
})

const pageDescription = computed(() => {
    if (!project.value) return t('seo.description_portfolio')
    const desc = t(project.value.description)
    const plain = desc.replace(/<[^>]*>/g, '')
    return plain.slice(0, 160)
})

const pageImage = computed(() => {
    const image = project.value?.image || '/OG_Image.webp'
    return image.startsWith('http') ? image : `${siteUrl}${image}`
})

useSeoMeta({
    title: pageTitle,
    description: pageDescription,
    ogTitle: pageTitle,
    ogDescription: pageDescription,
    ogImage: pageImage,
    ogUrl: projectUrl,
    ogType: 'article',
    twitterCard: 'summary_large_image'
})
</script>

<style lang="scss" scoped>
.project-page {
    &__hero {
        padding-block: 180px 40px;
    }

    &__not-found {
        text-align: center;
        padding-block: 80px 40px;

        h1 {
            font-size: $size_32px;
            margin-bottom: 24px;
        }
    }
}
</style>
