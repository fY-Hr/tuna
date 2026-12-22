<script lang="ts">
  import Plus from '@lucide/svelte/icons/plus';
  import ModalDialog from './ModalDialog.svelte';

  const { classProp, text } = $props();

  let isModalOpen = $state(false);
  let isLoading = $state(false);
</script>

<button type="button" class={classProp} onclick={() => isModalOpen = true}>
  <Plus width={16} height={16} />
  <span>{text}</span>
</button>

{#if isModalOpen}
  <ModalDialog bind:loadingState={isLoading} bind:modalOpenState={isModalOpen} classProp="max-w-lg flex flex-col">
      <div class="flex justify-between theme-font-primary border-b theme-border p-3 items-center">
        <button
          class="hover:brightness-150 rounded-full p-1 hover:cursor-pointer theme-surface px-2"
          onclick={() => isModalOpen = false}
        >
          Cancel
        </button>
        <span class="font-semibold px-2">New wave</span>
      </div>

      <form action="/home?/createWave" method="post" class="p-4">

        <input type="text" placeholder="What's on your mind?" class="outline-none w-full"/>
      </form>
  </ModalDialog>
{/if}
