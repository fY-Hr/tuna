<script lang="ts">
  import type { Snippet } from 'svelte';
  import LogOut from '@lucide/svelte/icons/log-out';
  import Loader from '@lucide/svelte/icons/loader';

  interface LogOutButtonProps {
    classProp?: string;
    children?: Snippet;
  }

  const { classProp, children }: LogOutButtonProps = $props();

  let validation = $state(false);
  let loading = $state(false);
</script>

<button type="button" class={classProp} onclick={() => validation = true}>
  <LogOut color="var(--color-error)" width={16} height={16} />
  {#if children}
    {@render children()}
  {/if}
</button>

{#if validation}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    role="presentation"
    onclick={(event) => {
      if (!loading && event.currentTarget === event.target) {
        validation = false;
      }
    }}
  >
    <div
      class="theme-surface w-full max-w-xs overflow-hidden rounded-3xl border theme-border shadow-2xl"
      role="dialog"
    >
      <div class="px-4 py-5">
        <h2 id="logout-title" class="text-lg font-semibold">Log out?</h2>
        <p class="mt-2 text-sm theme-text-secondary">
          Are you sure you want to log out?
        </p>
      </div>

      <div class="flex border-t theme-border">
        <button
          type="button"
          class="flex-1 px-6 py-4 text-sm font-semibold hover:bg-(--color-background-secondary) hover:brightness-90 hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          disabled={loading}
          onclick={() => validation = false}
        >
          Cancel
        </button>
        <form method="POST" action="/auth/logout" class="flex-1 border-l theme-border" onsubmit={() => loading = true}>
          <button
            type="submit"
            class="flex w-full items-center justify-center gap-2 px-3 py-4 text-sm font-semibold theme-error hover:bg-(--color-background-secondary) hover:brightness-90 hover:cursor-pointer disabled:cursor-wait disabled:opacity-70"
            disabled={loading}
          >
            {#if loading}
              <Loader color="var(--color-on-primary)" class="animate-spin" size={18} />
            {:else}
              Log out
            {/if}
          </button>
        </form>
      </div>
    </div>
  </div>
{/if}
