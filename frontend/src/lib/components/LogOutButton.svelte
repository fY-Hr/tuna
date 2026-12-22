<script lang="ts">
  import type { Snippet } from 'svelte';
  import LogOut from '@lucide/svelte/icons/log-out';
  import Loader from '@lucide/svelte/icons/loader';
  import ModalDialog from '#lib/components/ModalDialog.svelte';

  interface LogOutButtonProps {
    classProp?: string;
    children?: Snippet;
  }

  const { classProp, children }: LogOutButtonProps = $props();

  let isModalOpen = $state(false);
  let isLoading = $state(false);
</script>

<button type="button" class={classProp} onclick={() => isModalOpen = true}>
  <LogOut color="var(--color-error)" width={16} height={16} />
  {#if children}
    {@render children()}
  {/if}
</button>

{#if isModalOpen}
  <ModalDialog bind:loadingState={isLoading} bind:modalOpenState={isModalOpen} classProp="max-w-xs">
    <div class="px-4 py-5">
      <h2 id="logout-title" class="text-lg font-semibold">Log out?</h2>
        <p class="mt-2 text-sm theme-text-secondary">
          Are you sure you want to log out?
        </p>
      </div>

      <div class="flex border-t theme-border">
        <button
          type="button"
          class="flex-1 px-5 py-3 text-sm font-semibold hover:bg-(--color-background-secondary) hover:brightness-90 hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isLoading}
          onclick={() => isModalOpen = false}
        >
          Cancel
        </button>
        <form method="POST" action="/auth/logout" class="flex-1 border-l theme-border" onsubmit={() => isLoading = true}>
          <button
            type="submit"
            class="flex w-full items-center justify-center gap-2 px-2 py-3 text-sm font-semibold theme-error hover:bg-(--color-background-secondary) hover:brightness-90 hover:cursor-pointer disabled:cursor-wait disabled:opacity-70"
            disabled={isLoading}
          >
            {#if isLoading}
              <Loader color="var(--color-font-primary)" class="animate-spin" size={18} />
            {:else}
              Log out
            {/if}
          </button>
        </form>
      </div>
    </ModalDialog>
{/if}
