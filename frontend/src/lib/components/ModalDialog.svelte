<script lang="ts">
  import type { Snippet } from 'svelte';

  interface ModalDialogProps {
    loadingState?: boolean;
    modalOpenState?: boolean;
    classProp?: string;
    children: Snippet;
  }

  let {
    loadingState = $bindable(false),
    modalOpenState = $bindable(false),
    classProp,
    children
  }: ModalDialogProps = $props();
</script>

<div
  class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
  role="presentation"
  onclick={(event) => {
    if (!loadingState && event.currentTarget === event.target) {
      modalOpenState = false;
    }
  }}
>
  <div
    class={`${classProp} theme-surface w-full overflow-hidden rounded-3xl border theme-border shadow-2xl`}
    role="dialog"
  >
    {@render children()}
  </div>
</div>
