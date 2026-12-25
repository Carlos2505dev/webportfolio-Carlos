<template>
    <section id="clients" class="about__clients section">
        <h2 class="about__clients__title">
            {{ $t(client.title) }}
        </h2>
        <div class="about__clients__marquee">
            <ul class="about__clients__marquee__list container">
                <li v-for="clientItem in clients"
                    :key="clientItem.name"
                    class="about__clients__marquee__list__item"
                >
                    <div
                        :title="clientItem.name"
                        class="client-content"
                    >
                        <figure>
                            <NuxtImg :src="clientItem.image"
                                     width="140px"
                                     height="140px"
                                     :alt="$t('common.client_logo_alt', { name: clientItem.name })"
                                     :title="clientItem.name"
                                     format="webp"
                                     densities="x1 x2"
                                     quality="100"
                                     placeholder
                                     loading="lazy"
                            />
                        </figure>
                    </div>
                </li>
            </ul>
            <ul class="about__clients__marquee__list container" aria-hidden="true">
                <li v-for="clientItem in clients"
                    :key="clientItem.name"
                    class="about__clients__marquee__list__item"
                >
                    <div
                        :title="clientItem.name"
                        class="client-content"
                    >
                        <figure>
                            <NuxtImg :src="clientItem.image"
                                     width="140px"
                                     height="140px"
                                     :alt="$t('common.client_logo_alt', { name: clientItem.name })"
                                     :title="clientItem.name"
                                     format="webp"
                                     densities="x1 x2"
                                     quality="100"
                                     placeholder
                                     loading="lazy"
                            />
                        </figure>
                    </div>
                </li>
            </ul>
        </div>
    </section>
</template>

<script setup>
import { reactive } from '#imports'

const clients = [
    { name: 'AME - Academia Ministerial do Espírito', image: 'images/clients/AME.png', projectSlug: 'cre-2026' },
    { name: 'Enjoy Brasil', image: 'images/clients/enjoy-brasil.png', projectSlug: 'enjoy-brasil' },
    { name: 'InoveTech - Conectando Ideias Inovadoras', image: 'images/clients/InoveTech.png', projectSlug: 'inovetech' },
    { name: 'Meu Maná', image: 'images/clients/Meu-Mana.png', projectSlug: 'meu-mana' },
    { name: 'ChurchCora', image: 'images/clients/ChurchCora.jpeg', projectSlug: 'churchcora' },
    { name: 'Confeitaria Dolce Amore', image: 'images/clients/DolceAmore.png', projectSlug: 'dolce-amore' },
    { name: 'GoRango', image: 'images/clients/GoRango.png', projectSlug: 'gorango-admin' }
]

const client = reactive({
    title: 'clients.title'
})
</script>

<style lang="scss" scoped>

@keyframes scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(calc(-100% - var(--gap)));
  }
}
.about__clients{
    padding: 40px 0px;
    @media(max-width: $br_mobile){
        text-align: center;
    }
    &__title{
        font-size: $size_16px;
        font-weight: normal;
        margin-block: 12px;
        text-align: center;
        // font-family: $font_secondary;
        text-transform: uppercase;
        color: var(--text_color_smooth);
    }
    &__marquee{
        --gap: 16px;
        position: relative;
        display: flex;
        overflow: hidden;
        user-select: none;
        gap: var(--gap);
        @media(max-width:$br_mobile){
            margin-inline: 20px;
        }
        &:before{
            left: 0;
        }
        &:after{
            right: 0;
        }
        &__list{
            display: flex;
            justify-content: space-around;
            align-items: center;
            padding-block: 12px;
            gap: var(--gap);
            min-width: 100%;
            flex-shrink: 0;
            animation: 20s scroll infinite linear;
            @media(max-width:$br_mobile){
                animation: none;
                flex-wrap: wrap;
                justify-content: center;
            }
            &__item{
                display: grid;
                width: 100%;
                place-items: center;
                transition: $transition_default;
                // background-color: var(--bg_color_smooth);
                border-radius: 12px;
                border: 1px solid var(--text_color_transparent);
                overflow: hidden;
                
                @media(max-width:$br_mobile){
                    max-width: 100px;
                }
                
                &:hover {
                    border-color: var(--primary);
                }

                .client-content {
                    width: 100%;
                    height: 140px; /* Altura fixa para manter consistência */
                    display: grid;
                    place-items: center;
                    
                    @media(max-width:$br_mobile){
                        height: 100px;
                    }
                }

                figure{
                    opacity: 1;
                    transition: $transition_default;
                    display: block;
                    width: 100%;
                    height: 100%;
                    display: grid;
                    place-items: center;
                    
                    img{
                        display: block;
                        max-width: 85%;
                        max-height: 140px;
                        width: auto;
                        height: auto;
                        object-fit: contain;
                        margin: auto;
                    }
                }

                .client-name {
                    font-family: $font_primary;
                    font-weight: 600;
                    font-size: $size_14px;
                    color: var(--text_color);
                    text-align: center;
                    padding: 8px;
                    
                    @media(max-width:$br_mobile){
                        font-size: $size_12px;
                    }
                }
            }
        }
    }
}
</style>