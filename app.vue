<template>
    <NuxtLayout>
        <NuxtPage />
    </NuxtLayout>
</template>

<script setup lang="ts">
import { useHead, useSeoMeta, useI18n, useRoute, computed } from '#imports'

const { t, locale } = useI18n()
const route = useRoute()

const siteUrl = 'https://carlosnetodev.vercel.app'
// Canonical always points to the clean URL (never carries query params)
const canonicalUrl = computed(() => `${siteUrl}${route.path}`)

const ogLocale = computed(() => locale.value === 'pt' ? 'pt_BR' : 'en_US')

const jsonLd = computed(() => ({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Person',
            '@id': `${siteUrl}/#person`,
            name: 'Carlos Neto',
            givenName: 'Carlos',
            familyName: 'Neto',
            alternateName: 'Carlos Bezerra Neto',
            jobTitle: 'Fullstack Developer & Designer',
            description: t('jsonLd.personDescription'),
            url: siteUrl,
            image: `${siteUrl}/OG_Image.webp`,
            sameAs: [
                'https://www.linkedin.com/in/carlosbezerraneto/',
                'https://github.com/Carlos2505dev',
                'https://www.instagram.com/carlos_neto2007/'
            ],
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Salvador',
                addressRegion: 'BA',
                addressCountry: 'BR'
            },
            knowsAbout: ['Vue.js', 'Nuxt', 'React', 'React Native', 'TypeScript', 'JavaScript', 'UI/UX Design', 'Supabase', 'PostgreSQL'],
            worksFor: {
                '@type': 'Organization',
                name: 'Carlos Neto Freelancer'
            }
        },
        {
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            url: siteUrl,
            name: t('jsonLd.websiteName'),
            description: t('jsonLd.websiteDescription'),
            inLanguage: locale.value === 'pt' ? 'pt-BR' : 'en-US',
            publisher: { '@id': `${siteUrl}/#person` },
            potentialAction: {
                '@type': 'SearchAction',
                target: {
                    '@type': 'EntryPoint',
                    urlTemplate: locale.value === 'pt'
                        ? `${siteUrl}/portfolio?q={search_term_string}`
                        : `${siteUrl}/${locale.value}/portfolio?q={search_term_string}`
                },
                'query-input': 'required name=search_term_string'
            }
        }
    ]
}))

useHead({
    title: () => t('seo.title'),
    link: [
        { rel: 'canonical', href: canonicalUrl }
    ],
    script: [
        {
            type: 'application/ld+json',
            children: () => JSON.stringify(jsonLd.value)
        },
        {
            src: 'https://cdn.jsdelivr.net/gh/decio-afs/da-swarm@1/dist/da-swarm.min.js',
            defer: true,
            tagPosition: 'bodyClose',
            'data-trigger': 'query',
            'data-agents': '20',
            'data-speed': '2',
            'data-names': 'Helio, Ana, Bruno, Carla, Diego, Julia, Rafa'
        }
    ]
})

useSeoMeta({
    ogTitle: () => t('seo.title'),
    description: () => t('seo.description'),
    ogDescription: () => t('seo.description'),
    keywords: () => t('seo.keywords'),
    ogImage: `${siteUrl}/OG_Image.webp`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: () => t('seo.title'),
    ogUrl: canonicalUrl,
    ogSiteName: 'Carlos Neto',
    ogLocale: ogLocale,
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: () => t('seo.title'),
    twitterDescription: () => t('seo.description'),
    twitterImage: `${siteUrl}/OG_Image.webp`,
    twitterCreator: '@carlosnetodev',
    author: 'Carlos Neto'
})
</script>

<style lang="scss">
.page-enter-active,
.page-leave-active {
    transition: $transition_default;
}

.page-enter-from,
.page-leave-to {
    opacity: 0;
    // filter: blur(1rem);
}

.layout-enter-active,
.layout-leave-active {
    transition: $transition_default;
}

.layout-enter-from,
.layout-leave-to {
    opacity: 0;
    // filter: blur(1rem);
}

.fade-enter-active,
.fade-leave-active {
    transition: $transition_default;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
