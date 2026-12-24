import { createCarouselController } from '@ui-sdk/vue/carousel'
import { computed, onScopeDispose, shallowRef, triggerRef } from 'vue'

/** Connect a CarouselRoot to controls outside its component tree. */
export function useCarousel() {
  const controller = createCarouselController()
  // The SDK owns the state. Invalidate reads on changes, attachment and detachment.
  const source = shallowRef(controller)
  onScopeDispose(controller.subscribe(() => triggerRef(source)))

  return {
    controller,
    page: computed(() => source.value.getPage() ?? 1),
    pageCount: computed(() => source.value.getPageCount() ?? null),
    canNext: computed(() => source.value.canNext() ?? false),
    canPrevious: computed(() => source.value.canPrevious() ?? false),
    playing: computed(() => source.value.isPlaying() ?? false),
    progress: computed(() => source.value.getProgress() ?? 0),
    next: () => controller.next() ?? false,
    previous: () => controller.previous() ?? false,
    setPage: (page: number) => controller.setPage(page) ?? false,
    play: () => controller.play() ?? false,
    pause: () => controller.pause() ?? false,
  }
}
