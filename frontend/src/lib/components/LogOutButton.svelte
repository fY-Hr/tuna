<script lang="ts">
  import type { Snippet } from 'svelte';
  import LogOut from '@lucide/svelte/icons/log-out';

  interface LogOutButtonProps {
    classProp?: string;
    children?: Snippet;
  }

  const { classProp, children }: LogOutButtonProps = $props();
</script>

<form method="POST" action="/auth/logout" class="w-full">
  <button type="submit" class={classProp}>
    <LogOut color="var(--color-error)" width={16} height={16} />
    {#if children}
      {@render children()}
    {/if}
  </button>
</form>
