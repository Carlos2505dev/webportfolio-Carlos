<template>
    <AppModal ref="modalRef"
              class="modal__project"
              :openedModal="openedModal"
              @close:modal="closeModal"
    >
        <ProjectDetailContent
            v-if="projectDetails"
            :project="projectDetails"
            @select:project="handleSelectProject"
            @contact:similar="handleContactSimilar"
        />
    </AppModal>
</template>

<script setup>
import { nextTick, ref, toRefs } from '#imports'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const modalRef = ref(null)

const props = defineProps({
    projectDetails: {
        type: Object,
        default: null
    },
    openedModal: {
        type: Boolean,
        default: false
    }
})

const { projectDetails, openedModal } = toRefs(props)

const emits = defineEmits(['close:modal', 'contact:similar'])
function closeModal(){
    emits('close:modal')
}

async function handleSelectProject(targetSlug) {
    await router.push({ query: { ...route.query, project: targetSlug } })
    await nextTick()
    const scrollContainer = modalRef.value?.$el?.querySelector('.app__modal__container__content')
    if (scrollContainer) {
        scrollContainer.scrollTo({ top: 0, behavior: 'smooth' })
    }
}

function handleContactSimilar(selectedProject) {
    emits('contact:similar', selectedProject)
}
</script>

<style lang="scss" scoped>
.modal__project{
    :deep(.project-detail) {
        grid-template-columns: 440px 1fr;
        @media(max-width: $br_mobile) {
            grid-template-columns: 1fr;
        }
    }
    :deep(.project-detail__gallery) {
        max-height: 100vh;
        overflow: auto;
    }
}
</style>
