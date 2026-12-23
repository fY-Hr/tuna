<script lang="ts">
  import { applyAction, enhance, type SubmitFunction } from '$app/forms'
  import { Plus, WavesHorizontal, Loader } from '#lib/icons';
  import { getString } from '#lib/helper/getString.ts';
  import ModalDialog from './ModalDialog.svelte';

  const { classProp, text } = $props();

  let isModalOpen = $state(false);
  let isLoading = $state(false);
  let content = $state('');
  let errorMessage = $state('');

  let remaining = $derived(280 - content.length);
  let isEmpty = $derived(content.trim() === '');

  const handleSubmit: SubmitFunction = () => {
    isLoading = true;
    errorMessage = '';

    return async ({ result }) => {
      await applyAction(result);
      isLoading = false;

      if (result.type === 'success') {
        content = '';
        isModalOpen = false;
      } else if (result.type === 'failure') {
        errorMessage = getString(result.data?.message) || 'Your wave was not sent. Please try again.';
      } else if (result.type === 'error') {
        errorMessage = result.error?.message ?? 'Your wave was not sent. Please try again.';
      }
    };
  }
</script>

<button type="button" class={classProp} onclick={() => isModalOpen = true}>
  <Plus width={16} height={16} />
  <span>{text}</span>
</button>

{#if isModalOpen}
  <ModalDialog bind:loadingState={isLoading} bind:modalOpenState={isModalOpen} classProp="w-full max-w-lg flex flex-col overflow-hidden rounded-2xl shadow-2xl">
    <div class="grid grid-cols-[1fr_auto_1fr] items-center border-b theme-border theme-font-primary px-4 py-3">
      <button
        type="button"
        class="justify-self-start rounded-full px-3 py-1 text-sm theme-surface hover:brightness-90 hover:cursor-pointer focus-visible:outline-2 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={isLoading}
        onclick={() => isModalOpen = false}
      >
        Cancel
      </button>
      <div class="flex items-center gap-2">
        <WavesHorizontal size={18} />
        <h2 class="font-semibold mb-1">New wave</h2>
      </div>
    </div>

    <form
      method="POST"
      action="/home?/createWave"
      class="flex flex-col"
      use:enhance={handleSubmit}
    >
      <textarea
        name="content"
        id="content"
        rows="5"
        bind:value={content}
        maxlength=280
        placeholder="What's on your mind?"
        class="w-full resize-none px-5 py-4 text-lg leading-relaxed outline-none"
        readonly={isLoading}
        required
      ></textarea>

      {#if errorMessage}
        <p role="alert" class="px-5 pb-3 text-sm theme-error">{errorMessage}</p>
      {/if}

      <div class="flex items-center justify-between gap-3 border-t theme-border px-4 py-3">
        <span class="text-sm theme-text-secondary">Keep it kind and respectful.</span>

        <div class="flex items-center gap-3">
          <span class={`text-sm ${remaining <= 20 ? 'theme-error' : 'theme-text-secondary'}`}>
            {remaining}
          </span>
          <button
            type="submit"
            disabled={isLoading || isEmpty}
            class="flex min-w-17 items-center justify-center gap-2 rounded-full theme-button-primary px-2 py-1.5 font-semibold hover:brightness-90 hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {#if isLoading}
              <Loader size={16} class="animate-spin" />
            {:else}
              Send
            {/if}
          </button>
        </div>
      </div>
    </form>
  </ModalDialog>
{/if}
