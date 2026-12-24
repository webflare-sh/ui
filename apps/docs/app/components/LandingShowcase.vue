<script setup lang="ts">
import { css } from 'styled-system/css'

const initial = { name: 'Design system', notifications: true }
const draft = reactive({ ...initial })
const snapshot = shallowRef(initial)
const saved = shallowRef(false)
function save() {
  snapshot.value = { ...draft }
  saved.value = true
}

watch(draft, () => saved.value = false)
</script>

<template>
  <div
    :class="css({
      display: 'grid',
      placeItems: 'center',
      borderRadius: '3xl',
      p: { base: 'sm', sm: '3xl', xl: '5xl' },
      bg: 'accent-subtle',
      backgroundImage: 'radial-gradient(token(colors.primary/35) 1px, transparent 1px)',
      backgroundSize: '16px 16px',
    })"
  >
    <WfCardRoot
      border-radius="xl"
      :css="{ root: css.raw({ width: '100%', maxWidth: '410px', boxShadow: 'float' }) }"
    >
      <template #header>
        <WfCardHeader title="Project settings">
          <template #subtitle>
            <span
              role="status"
              :class="css({ fontSize: 'sm', color: 'text.muted' })"
            >{{ saved ? 'Changes saved locally' : 'Interactive preview' }}</span>
          </template>
          <template #icon>
            <span
              class="icon icon-package-bold"
              :class="css({ fontSize: '2xl', color: 'primary' })"
              aria-hidden="true"
            />
          </template>
        </WfCardHeader>
      </template>
      <WfCardBody>
        <form
          :class="css({ display: 'grid', gap: 'lg' })"
          @submit.prevent="save"
        >
          <WfFieldInput
            v-model="draft.name"
            label="Project name"
            required
            maxlength="40"
          />
          <WfSwitchRoot
            v-model="draft.notifications"
            label="Email updates"
            :css="{ root: css.raw({ flexDirection: 'row-reverse', justifyContent: 'space-between' }) }"
          />
          <div>
            <div :class="css({ display: 'flex', justifyContent: 'space-between', mb: 'xs', fontSize: 'sm', alignItems: 'center' })">
              <strong>Storage</strong>
              <WfBadgeRoot
                label="6.4 of 10 GB"
                size="sm"
              />
            </div>
            <WfProgressRoot
              aria-label="Storage used"
              :model-value="64"
              size="sm"
            />
          </div>
          <div :class="css({ display: 'flex', justifyContent: 'end', flexWrap: 'wrap', gap: 'xs', mt: 'xs' })">
            <WfButton
              size="sm"
              label="Reset"
              @click="Object.assign(draft, snapshot); saved = false"
            />
            <WfButton
              size="sm"
              label="Save changes"
              type="submit"
              color="primary"
            />
          </div>
        </form>
      </WfCardBody>
    </WfCardRoot>
  </div>
</template>
