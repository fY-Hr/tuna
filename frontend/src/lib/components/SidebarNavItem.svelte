<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    href: string;
    label: string;
    active?: boolean;
    children?: Snippet;
  }

  let { href, label, active = false, children }: Props = $props();
</script>

<a
  {href}
  class:nav-active={active}
  aria-current={active ? 'page' : undefined}
  class="flex items-center gap-2 hover:bg-(--color-background-secondary) p-1 px-3 rounded-lg transition-all duration-50 hover:cursor-pointer"
>
  {#if children}
    {@render children()}
  {/if}
  <span>{label}</span>
</a>
