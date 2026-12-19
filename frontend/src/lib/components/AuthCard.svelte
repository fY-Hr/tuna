<script lang="ts">
  import TunaIcon from "#lib/components/icons/TunaIcon.svelte";
  import TunaIconOpen from "#lib/components/icons/TunaIconOpen.svelte";

  import type { Snippet } from 'svelte';

  interface Props {
    children?: Snippet;
    title: string;
    subtitle: string;
    coloredText: string;
    open?: boolean;
  }

  let {
    children,
    title,
    subtitle,
    coloredText,
    open = false
  }: Props = $props();
</script>

<div class="theme-card theme-text-primary w-full h-full flex flex-col justify-end items-center md:h-auto md:w-2xl md:flex-row md:rounded-xl md:p-2 md:pb-0">
  <div class="theme-surface w-full h-4/6 flex flex-col rounded-t-[3rem] md:rounded-none md:w-1/2 md:h-full md:p-8">
    <div class="flex flex-col items-center pt-7 md:pt-0">
      <div class="flex flex-col items-center md:hidden">
        <h1 class="text-3xl font-bold">{title}<span class="theme-text-primary-color">{coloredText}</span>!</h1>
        <p class="text-md">{subtitle}</p>
      </div>
      {#if children}
        {@render children()}
      {/if}
    </div>
  </div>

  <div class="hidden md:flex w-1/2 h-full p-8 pb-0 flex-col justify-between gap-3">
    <div class="flex flex-col theme-text-primary">
      <h1 class="text-4xl font-bold">{title}<span class="theme-text-primary-color">{coloredText}</span>!</h1>
      <p class="text-md">{subtitle}</p>
    </div>
    <div class="flex justify-center relative">
      {#if open}
        <TunaIconOpen classProp="theme-icon-primary" width={175} height={175} />
      {:else}
        <TunaIcon classProp="theme-icon-primary" width={175} height={175} />
      {/if}
    </div>
  </div>
</div>
