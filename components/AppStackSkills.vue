<template>
    <ul v-if="!small" class="skills__stacks">
        <li v-for="stack in stackList"
            :key="stack.name"
            class="skills__stacks__item"
            :class="[getIconClass(stack.name), { 'is-clickable': clickable }]"
        >
            <button
                v-if="clickable"
                type="button"
                class="skills__stacks__trigger"
                :aria-label="stack.name"
                @click="emits('select:stack', stack)"
            >
                <strong>{{ stack.name }}</strong>
                <AppIcon :IconName="stack.logo" />
            </button>
            <template v-else>
                <strong>{{ stack.name }}</strong>
                <AppIcon :IconName="stack.logo" />
            </template>
        </li>
        <li v-if="maxItems && stacks.length > maxItems" class="skills__stacks__button">
            <AppButton :aria-label="stackList.length > maxItems ? $t('common.aria.less') : $t('common.aria.more')"
                       class="secondary icononly"
                       :class="stackList.length > maxItems ? 'opened' : ''"
                       @click="showAll"
            >
                <AppIcon IconName="ph:plus-bold" />
                <span v-if="stackList.length == maxItems">
                    {{ stacks.length - maxItems }}
                </span>
                <span class="visually-hidden">
                    {{ stackList.length > maxItems ? $t('common.aria.less') : $t('common.aria.more') }}
                </span>
            </AppButton>
        </li>
    </ul>
    <ul v-else class="skills__stacks small">
        <li v-for="stack in stackList"
            :key="stack.name"
            class="skills__stacks__item"
            :class="[getIconClass(stack.name), { 'is-clickable': clickable }]"
        >
            <button
                v-if="clickable"
                type="button"
                class="skills__stacks__trigger"
                :aria-label="stack.name"
                @click="emits('select:stack', stack)"
            >
                <strong>{{ stack.name }}</strong>
                <AppIcon :IconName="stack.logo" />
            </button>
            <template v-else>
                <strong>{{ stack.name }}</strong>
                <AppIcon :IconName="stack.logo" />
            </template>
        </li>
        <li v-if="maxItems && stacks.length > maxItems" class="skills__stacks__button">
            <AppButton 
                :aria-label="stackList.length > maxItems ? $t('common.aria.less') : $t('common.aria.more')" 
                class="secondary icononly"
                :class="stackList.length > maxItems ? 'opened' : ''"
                @click="showAll"
            >
                <AppIcon IconName="ph:plus-bold" />
                <span v-if="stackList.length == maxItems">
                    {{ stacks.length - maxItems }}
                </span>
                <span class="visually-hidden">
                    {{ stackList.length > maxItems ? $t('common.aria.less') : $t('common.aria.more') }}
                </span>
            </AppButton>
        </li>
    </ul>
</template>

<script setup>
import { ref, onMounted, watch } from '#imports'
const props = defineProps({
    stacks: {
        type: Array,
        default: () => []
    },
    maxItems: {
        type: Number,
        required: false
    },
    small: {
        type: Boolean
    },
    clickable: {
        type: Boolean,
        default: false
    }
})

const emits = defineEmits(['select:stack'])

let stackList = ref(props.stacks)

watch(() => props.stacks, (newVal) => {
    if (props.maxItems != null) {
        stackList.value = newVal.slice(0, props.maxItems)
    } else {
        stackList.value = newVal
    }
})
onMounted(() => {
    if(props.maxItems != null){
        stackList.value = props.stacks.slice(0, props.maxItems)
    }else{
        stackList.value = props.stacks
    }
})

function showAll(){
    if(stackList.value.length == props.maxItems){
        stackList.value = props.stacks
    }else{
        stackList.value = props.stacks.slice(0, props.maxItems)
    }
}

function getIconClass(name) {
    if (name === 'Node.js') return 'icon-nodejs'
    if (name === 'Playwright') return 'icon-playwright'
    return ''
}

</script>

<style lang="scss" scoped>
    .skills__stacks{
        display: flex;
        // margin: auto;
        align-items: center;
        flex-wrap: wrap;
        gap: 20px;
        justify-content: center;
        &.small{
            gap: 0;
            .skills__stacks__item{
                background-color: var(--bg_color);
                border-radius: 50%;
                width: 40px;
                font-size: $size_20px;
                margin-left: -12px;
                box-shadow: none;
                border-color: var(--text_color_transparent);
                // Node.js - green color in both light and dark mode
                &.icon-nodejs {
                    color: #84CC16 !important; // lime-500
                    i {
                        svg {
                            fill: #84CC16 !important;
                        }
                    }
                }
                // Playwright - larger size
                &.icon-playwright {
                    font-size: $size_24px;
                }
            }
        }
        &__item{
            aspect-ratio: 1;
            font-size: $size_40px;
            width: 80px;
            display: grid;
            place-items: center;
            transition: $transition_default;
            border-radius: 20px;
            background-color: var(--text_color_transparent);
            border: 1px solid var(--text_color_transparent);
            color: var(--text_color);
            box-shadow: 0 4px 20px 0 var(--text_color_transparent), inset 8px -12px 32px 0 var(--bg_color);
            &.is-clickable {
                cursor: pointer;

                &:hover {
                    border-color: var(--primary);
                }
            }
            .skills__stacks__trigger {
                all: unset;
                display: grid;
                place-items: center;
                width: 100%;
                height: 100%;
                cursor: pointer;
                position: relative;
            }
            &.no-bg{
                background-color: transparent;
                box-shadow: none;
                width: fit-content;
                margin-left: 0; 
            }
            &:first-child{
                margin-left: 0;
            }
            strong{
                background-color: var(--text_color);
                color: var(--bg_color);
                font-size: $size_8px;
                font-weight: normal;
                padding: 4px 8px;
                border-radius: $size_8px;
                position: absolute;
                top: 0;
                transition: $transition_default;
                opacity: 0;
                text-transform: uppercase;
                text-align: center;
                white-space: nowrap;
            }
            &:hover{
                z-index: 1;
                transform: scale(1.2);
                strong{
                    top: -28px;
                    opacity: 1;
                }
            }
            // Node.js - green color in both light and dark mode
            &.icon-nodejs {
                color: #84CC16 !important; // lime-500
                i {
                    svg {
                        fill: #84CC16 !important;
                    }
                }
            }
            // Playwright - larger size
            &.icon-playwright {
                font-size: $size_48px;
            }
        }
        &__button{
            position: relative;
            
            button{
                transition: $transition_default;
                margin-left: -12px;
                gap: 0px;
                i{
                    font-size: $size_14px;
                }
                &.opened{
                    transform: rotate(45deg);
                }
                span{
                    font-size: $size_12px;
                }
            }
        }
    }
</style>