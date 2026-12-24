import { defineComponent, h } from 'vue'

// h(string) always creates a native element, even if the app registered that name.
export default defineComponent({
  inheritAttrs: false,
  props: { as: { type: String, required: true } },
  setup(props, { attrs, slots }) {
    return () => h(props.as, attrs, slots.default?.())
  },
})
