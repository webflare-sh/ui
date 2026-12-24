import { DialogClose, DialogTitle } from '@ui-sdk/vue/dialog'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { shallowRef } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Button from '../src/components/Button/Button.vue'
import DialogRoot from '../src/components/Dialog/DialogRoot.vue'

enableAutoUnmount(afterEach)

const dialog = () => document.querySelector<HTMLElement>('[role="dialog"]')

describe('Dialog', () => {
  it.each(['close button', 'Escape', 'backdrop'])('opens through the model and restores focus on dismissal by %s', async (action) => {
    const wrapper = mount({
      components: { Button, DialogRoot },
      setup: () => ({ open: shallowRef(false) }),
      template: `
        <Button label="Edit" @click="open = true" />
        <DialogRoot v-model:open="open" title="Edit draft" description="Review changes" close-label="Dismiss">
          <button>Save</button>
        </DialogRoot>
      `,
    }, { attachTo: document.body })
    const opener = wrapper.get('button')
    expect(dialog()).toBeNull()
    opener.element.focus()
    await opener.trigger('click')
    await flushPromises()

    const content = dialog()!
    expect(content.getAttribute('aria-modal')).toBe('true')
    expect(content.getAttribute('data-presentation')).toBe('dialog')
    expect(document.getElementById(content.getAttribute('aria-labelledby')!)?.textContent).toBe('Edit draft')
    expect(document.getElementById(content.getAttribute('aria-describedby')!)?.textContent).toBe('Review changes')
    const close = content.querySelector<HTMLButtonElement>('button[aria-label="Dismiss"]')!
    expect(close.querySelector('.icon-x-bold')).toBeTruthy()
    expect(content.contains(document.activeElement)).toBe(true)
    await vi.waitFor(() => expect(document.documentElement.style.overflow).toBe('hidden'))

    if (action === 'close button') close.click()
    else if (action === 'Escape') {
      close.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    }
    else {
      const backdrop = document.querySelector<HTMLElement>('[data-slot="dialog-backdrop"]')!
      backdrop.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'mouse', bubbles: true, cancelable: true }))
      backdrop.dispatchEvent(new PointerEvent('pointerup', { pointerType: 'mouse', bubbles: true }))
      backdrop.click()
    }
    await flushPromises()
    expect(wrapper.getComponent(DialogRoot).props('open')).toBe(false)
    expect(dialog()).toBeNull()
    expect(document.activeElement).toBe(opener.element)
    expect(document.documentElement.style.overflow).toBe('')
  })

  it('renders slot content inside the labelled title and description', async () => {
    mount(DialogRoot, {
      attachTo: document.body,
      props: { open: true },
      slots: { 'title': '<strong>Draft</strong>', 'description': '<em>Saved</em>', 'close-icon': '×' },
    })
    await flushPromises()
    const content = dialog()!
    const title = content.querySelector('[data-slot="dialog-title"]')!
    const description = content.querySelector('[data-slot="dialog-description"]')!
    expect(title.querySelector('strong')?.textContent).toBe('Draft')
    expect(description.querySelector('em')?.textContent).toBe('Saved')
    expect(content.getAttribute('aria-labelledby')).toBe(title.id)
    expect(content.getAttribute('aria-describedby')).toBe(description.id)
    expect(content.querySelector('button[aria-label="Close"]')?.textContent).toBe('×')
  })

  it('escapes title and description props', () => {
    mount(DialogRoot, {
      attachTo: document.body,
      props: { open: true, title: '<b>Draft</b>', description: '<i>Saved</i>' },
    })
    expect(dialog()?.querySelector('h2')?.textContent).toBe('<b>Draft</b>')
    expect(dialog()?.querySelector('p')?.textContent).toBe('<i>Saved</i>')
  })

  it('replaces the full header while keeping the body', () => {
    mount(DialogRoot, {
      attachTo: document.body,
      props: { open: true, title: 'Default' },
      global: { components: { DialogTitle, DialogClose } },
      slots: {
        header: '<header><DialogTitle>Custom</DialogTitle><DialogClose>Finish</DialogClose></header>',
        default: 'Body',
      },
    })
    const content = dialog()!
    expect(content.textContent).toBe('CustomFinishBody')
    expect(content.getAttribute('aria-labelledby')).toBe(content.querySelector('header h2')?.id)
    expect(content.querySelector('[aria-label="Close"]')).toBeNull()
  })
})
