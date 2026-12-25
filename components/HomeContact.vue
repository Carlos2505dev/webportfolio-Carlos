<template>
    <section class="contact section">
        <div class="contact__cta">
            <div class="contact__cta__logo">
                <NuxtImg src="/logo_cn.webp"
                         :alt="$t('common.logo_alt')"
                         width="100"
                         height="100"
                />
            </div>
            <h2 id="contact-cta-title" class="contact__cta__title large-title">
                {{ $t(contact.title) }}
            </h2>
            <p class="contact__cta__subtitle">
                {{ $t(contact.subtitle) }}
            </p>
            <div v-if="referencedProject" class="contact__cta__reference">
                <span class="contact__cta__reference__label">
                    {{ $t('contact.reference_label') }}
                </span>
                <strong class="contact__cta__reference__name">
                    {{ $t(referencedProject.name) }}
                </strong>
                <button
                    type="button"
                    class="contact__cta__reference__clear"
                    :aria-label="$t('contact.reference_clear')"
                    @click="clearContactReference"
                >
                    <AppIcon IconName="ph:x-bold" />
                </button>
            </div>
            <div class="contact__cta__buttons">

                <AppButton class="primary lg" :hasLink="emailHref">
                    {{ $t(contact.button) }}
                    <AppIcon IconName="carlos-icon:arrow-up-right" />
                </AppButton>
            </div>

            <ul class="contact__cta__social">
                <li class="contact__cta__social__item">
                    <NuxtLink :aria-label="$t('common.aria.linkedin')"
                              to="https://www.linkedin.com/in/carlosbezerraneto/"
                              target="_new"
                    >
                        <AppIcon IconName="bxl:linkedin" /> <span class="visually-hidden">{{ $t('common.aria.linkedin') }}</span>
                    </NuxtLink>
                </li>
                <li class="contact__cta__social__item">
                    <NuxtLink :aria-label="$t('common.aria.github')"
                              to="https://github.com/Carlos2505dev"
                              target="_new"
                    >
                        <AppIcon IconName="bxl:github" /> <span class="visually-hidden">{{ $t('common.aria.github') }}</span>
                    </NuxtLink>
                </li>
                <li class="contact__cta__social__item">
                    <NuxtLink :aria-label="$t('common.aria.instagram')"
                              to="https://www.instagram.com/carlos_neto2007/"
                              target="_new"
                    >
                        <AppIcon IconName="bxl:instagram-alt" /> <span class="visually-hidden">{{ $t('common.aria.instagram') }}</span>
                    </NuxtLink>
                </li>
                <li class="contact__cta__social__item">
                    <NuxtLink :aria-label="$t('common.aria.whatsapp')"
                              :to="whatsappUrl"
                              target="_new"
                    >
                        <AppIcon IconName="bxl:whatsapp" /> <span class="visually-hidden">{{ $t('common.aria.whatsapp') }}</span>
                    </NuxtLink>
                </li>
            </ul>
        </div>
    </section>
</template>

<script setup>
import { reactive, computed } from '#imports'
import { useContactReference } from '@/composables/useContactReference'

const { t } = useI18n()
const { referencedProject, clearContactReference } = useContactReference()

const emailHref = computed(() => {
    const base = 'mailto:carlosbezerrajr2007@gmail.com'
    if (!referencedProject.value) return base
    const projectName = t(referencedProject.value.name)
    const subject = encodeURIComponent(t('contact.email_similar_subject', { project: projectName }))
    const body = encodeURIComponent(t('contact.email_similar_body', { project: projectName }))
    return `${base}?subject=${subject}&body=${body}`
})

const whatsappUrl = computed(() => {
    const messageText = referencedProject.value
        ? t('contact.whatsapp_similar_message', { project: t(referencedProject.value.name) })
        : t('contact.whatsapp_message')
    const message = encodeURIComponent(messageText)
    return `https://wa.me/5571987848522?text=${message}`
})

const contact = reactive({
    title: 'contact.title',
    subtitle: 'contact.subtitle',
    button: 'contact.cta'
})
</script>

<style lang="scss" scoped>
.contact{
    min-height: 80vh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    background-color: var(--primary);
    overflow: hidden;
    ::selection {
        background-color: var(--pure_black);
        color: var(--primary);
    }
    &__cta{
        padding-block: 120px;
        text-align: center;
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        max-width: 580px;
        margin: auto;
        &__logo{
            color: var(--pure_black);
            padding-block: 40px;
            img {
                animation: rotate 4s infinite linear;
                width: 100px;
                height: 100px;
                object-fit: contain;
            }
        }
        &__title{
            color: var(--pure_black);
            font-weight: 600;
            font-size: $size_60px;
            line-height: $size_64px;
        }
        &__subtitle{
            font-weight: normal;
            font-size: $size_20px;
            color: var(--pure_black);
            margin-bottom: 40px;
        }
        &__reference{
            display: inline-flex;
            align-items: center;
            gap: 8px;
            flex-wrap: wrap;
            justify-content: center;
            padding: 10px 16px;
            margin-bottom: 24px;
            border-radius: 999px;
            background-color: rgba(19, 19, 21, 0.12);
            border: 1px solid rgba(19, 19, 21, 0.25);
            color: var(--pure_black);
            font-family: $font_secondary;
            font-size: $size_14px;

            &__label {
                opacity: 0.85;
            }

            &__name {
                font-weight: 700;
            }

            &__clear {
                display: grid;
                place-items: center;
                width: 22px;
                height: 22px;
                border: none;
                border-radius: 50%;
                background-color: var(--pure_black);
                color: var(--primary);
                cursor: pointer;
                font-size: $size_12px;
                transition: $transition_default;

                &:hover {
                    transform: scale(1.1);
                }
            }
        }
        &__buttons{
            display: flex;
            gap: 20px;
            i{
                font-size: $size_28px;
            }
        }

                &__social {
                    position: relative;
                    z-index: 2;
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 20px;
                    margin-block: 40px;
        
                    @media(max-width: $br_mobile) {
                        justify-content: center;
                    }
        
                    &__item {
                        a {
                            display: flex;
                            gap: 12px;
                            font-size: $size_28px;
                            color: var(--pure_black);
                            transition: $transition_default;
        
                            &:hover {
                                transform: scale(1.2);
                            }
                        }
        
                        &.email {
                            display: none;
        
                            @media(max-width: $br_mobile) {
                                display: flex;
                            }
                        }
                    }
                }
    }
}
</style>