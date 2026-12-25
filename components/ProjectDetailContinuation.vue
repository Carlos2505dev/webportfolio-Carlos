<template>
    <section class="project-continuation">
        <div class="project-continuation__cta">
            <div class="project-continuation__cta__copy">
                <h3 class="project-continuation__cta__title">
                    {{ $t('project_detail.similar_cta_title') }}
                </h3>
                <p class="project-continuation__cta__subtitle">
                    {{ $t('project_detail.similar_cta_subtitle') }}
                </p>
            </div>
            <AppButton
                class="primary"
                type="button"
                @click="emits('contact:similar', project)"
            >
                {{ $t('project_detail.similar_cta_button') }}
                <AppIcon IconName="carlos-icon:arrow-up-right" />
            </AppButton>
        </div>

        <div v-if="relatedProjects.length > 0" class="project-continuation__related">
            <header class="project-continuation__related__header">
                <h3>{{ $t('project_detail.related_title') }}</h3>
                <p>{{ $t('project_detail.related_subtitle') }}</p>
            </header>
            <ul class="project-continuation__related__grid">
                <li
                    v-for="item in relatedProjects"
                    :key="item.project.id"
                    class="project-continuation__related__card"
                >
                    <button
                        type="button"
                        class="project-continuation__related__card__trigger"
                        @click="selectProject(item.project.slug)"
                    >
                        <div class="project-continuation__related__card__image">
                            <NuxtImg
                                #default="{ src, isLoaded, imgAttrs }"
                                :alt="$t(item.project.name)"
                                :src="item.project.image"
                                sizes="100vw sm:360px md:360px lg:480px"
                                quality="90"
                                densities="x1 x2"
                                :custom="true"
                                loading="lazy"
                            >
                                <img
                                    v-if="isLoaded"
                                    v-bind="imgAttrs"
                                    :src="src"
                                />
                                <img
                                    v-else
                                    src="~/assets/carlos-icons/logo-symbol-outline.png"
                                    class="placeholder-logo"
                                    :alt="$t('common.loading')"
                                />
                            </NuxtImg>
                        </div>
                        <div class="project-continuation__related__card__body">
                            <span class="project-continuation__related__card__client">
                                {{ $t(item.project.client) }}
                            </span>
                            <h4 class="project-continuation__related__card__title">
                                {{ $t(item.project.name) }}
                            </h4>
                            <ul class="project-continuation__related__card__tags">
                                <li
                                    v-for="tag in getDisplayTags(item)"
                                    :key="tag"
                                    :class="{ 'is-shared': item.sharedTags.includes(tag) }"
                                >
                                    {{ $t(tag) }}
                                </li>
                            </ul>
                        </div>
                    </button>
                </li>
            </ul>
        </div>

        <nav
            v-if="adjacentProjects.previous || adjacentProjects.next"
            class="project-continuation__nav"
            aria-label="Project navigation"
        >
            <AppButton
                v-if="adjacentProjects.previous"
                class="outline project-continuation__nav__btn project-continuation__nav__btn--prev"
                type="button"
                @click="selectProject(adjacentProjects.previous.slug)"
            >
                <AppIcon IconName="ph:arrow-left-bold" />
                <span class="project-continuation__nav__btn__text">
                    <small>{{ $t('project_detail.previous_project') }}</small>
                    <strong>{{ $t(adjacentProjects.previous.name) }}</strong>
                </span>
            </AppButton>

            <AppButton
                v-if="adjacentProjects.next"
                class="outline project-continuation__nav__btn project-continuation__nav__btn--next"
                type="button"
                @click="selectProject(adjacentProjects.next.slug)"
            >
                <span class="project-continuation__nav__btn__text">
                    <small>{{ $t('project_detail.next_project') }}</small>
                    <strong>{{ $t(adjacentProjects.next.name) }}</strong>
                </span>
                <AppIcon IconName="ph:arrow-right-bold" />
            </AppButton>
        </nav>
    </section>
</template>

<script setup>
import { computed, toRefs } from '#imports'
import portfolio from '@/localData/portfolio'
import { getAdjacentProjects, getRelatedProjects } from '@/composables/projectNavigation'

const props = defineProps({
    project: {
        type: Object,
        required: true
    }
})

const { project } = toRefs(props)

const emits = defineEmits(['select:project', 'contact:similar'])

const adjacentProjects = computed(() => {
    return getAdjacentProjects(portfolio, project.value.slug)
})

const relatedProjects = computed(() => {
    return getRelatedProjects(portfolio, project.value, 3)
})

function getDisplayTags(item) {
    const sharedSet = new Set(item.sharedTags)
    const remaining = (item.project.tags || []).filter((tag) => !sharedSet.has(tag))
    return [...item.sharedTags, ...remaining].slice(0, 3)
}

function selectProject(slug) {
    emits('select:project', slug)
}
</script>

<style lang="scss" scoped>
.project-continuation {
    display: flex;
    flex-direction: column;
    gap: 48px;
    padding: 48px 40px 64px;
    border-top: 1px solid var(--text_color_transparent);
    background-color: var(--bg_color);

    @media (max-width: $br_mobile) {
        gap: 36px;
        padding: 36px 20px 48px;
    }

    &__cta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        padding: 28px 32px;
        border-radius: 16px;
        border: 1px solid var(--text_color_transparent);
        background-color: var(--text_color_transparent);

        @media (max-width: $br_tablet) {
            flex-direction: column;
            align-items: flex-start;
            padding: 24px 20px;
        }

        &__copy {
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        &__title {
            margin: 0;
            font-size: $size_24px;
            line-height: 1.2;
            color: var(--text_color);
        }

        &__subtitle {
            margin: 0;
            font-size: $size_14px;
            font-family: $font_tertiary;
            color: var(--text_color_smooth);
            line-height: 1.5;
        }
    }

    &__related {
        display: flex;
        flex-direction: column;
        gap: 20px;

        &__header {
            display: flex;
            flex-direction: column;
            gap: 4px;

            h3 {
                margin: 0;
                font-size: $size_24px;
                color: var(--text_color);
            }

            p {
                margin: 0;
                font-size: $size_14px;
                font-family: $font_tertiary;
                color: var(--text_color_smooth);
            }
        }

        &__grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 20px;
            list-style: none;
            margin: 0;
            padding: 0;

            @media (max-width: $br_tablet) {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            @media (max-width: $br_mobile) {
                grid-template-columns: 1fr;
            }
        }

        &__card {
            display: flex;

            &__trigger {
                width: 100%;
                display: flex;
                flex-direction: column;
                text-align: left;
                padding: 0;
                border-radius: 14px;
                overflow: hidden;
                border: 1px solid var(--text_color_transparent);
                background-color: var(--bg_color);
                color: var(--text_color);
                cursor: pointer;
                transition: $transition_default;

                &:hover,
                &:focus-visible {
                    border-color: var(--primary);
                    transform: translateY(-4px);
                    outline: none;
                }
            }

            &__image {
                width: 100%;
                aspect-ratio: 16 / 10;
                background-color: var(--text_color_transparent);
                overflow: hidden;
                display: grid;
                place-items: center;

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                }

                .placeholder-logo {
                    width: 48px;
                    height: 48px;
                    object-fit: contain;
                    animation: rotate 2s infinite linear;
                }
            }

            &__body {
                padding: 16px;
                display: flex;
                flex-direction: column;
                gap: 8px;
                flex-grow: 1;
            }

            &__client {
                font-size: $size_12px;
                font-family: $font_tertiary;
                text-transform: uppercase;
                color: var(--text_color_smooth);
            }

            &__title {
                margin: 0;
                font-size: $size_16px;
                line-height: 1.35;
                color: var(--text_color);
            }

            &__tags {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
                list-style: none;
                margin: auto 0 0;
                padding: 6px 0 0;

                li {
                    font-size: $size_12px;
                    font-family: $font_secondary;
                    text-transform: uppercase;
                    font-weight: 600;
                    padding: 3px 8px;
                    border-radius: 6px;
                    border: 1px solid var(--text_color_transparent);
                    color: var(--text_color_smooth);

                    &.is-shared {
                        border-color: var(--primary);
                        color: var(--text_color);
                    }
                }
            }
        }
    }

    &__nav {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
        padding-top: 8px;

        @media (max-width: $br_mobile) {
            grid-template-columns: 1fr;
        }

        &__btn {
            width: 100%;
            justify-content: space-between;
            padding: 16px 20px;
            text-align: left;

            &--prev {
                justify-content: flex-start;
            }

            &--next {
                justify-content: flex-end;
                text-align: right;
            }

            &__text {
                display: flex;
                flex-direction: column;
                gap: 4px;
                min-width: 0;

                small {
                    font-size: $size_12px;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    opacity: 0.7;
                }

                strong {
                    font-size: $size_16px;
                    font-weight: 600;
                    line-height: 1.3;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
            }
        }
    }
}
</style>
