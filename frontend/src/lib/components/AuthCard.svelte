<script lang="ts">
  import tunaIcon from "../assets/tuna-icon.svg";
  import tunaIconOpen from "../assets/tuna-icon-open.svg";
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

<div class="w-full h-full flex flex-col justify-end items-center md:h-auto md:w-2xl md:flex-row md:bg-white md:rounded-xl md:p-2 md:pb-0 text-gray-700 md:shadow-xl">
  <div class="w-full h-4/6 bg-white flex flex-col rounded-t-[3rem] md:rounded-none md:w-1/2 md:h-full md:p-8">
    <div class="flex flex-col items-center pt-7 md:pt-0">
      <div class="flex flex-col items-center md:hidden">
        <h1 class="text-3xl font-bold">{title}<span class="text-[#7BA0FF]">{coloredText}</span>!</h1>
        <p class="text-md">{subtitle}</p>
      </div>
      {#if children}
        {@render children()}
      {/if}
    </div>
  </div>

  <div class="hidden md:flex w-1/2 h-full p-8 pb-0 flex-col justify-between gap-3">
    <div class="flex flex-col text-gray-700">
      <h1 class="text-4xl font-bold">{title}<span class="text-[#7BA0FF]">{coloredText}</span>!</h1>
      <p class="text-md">{subtitle}</p>
    </div>
    <div class="flex justify-center relative">
      <enhanced:img src={open ? tunaIconOpen : tunaIcon} alt="Tuna Icon" class="w-40" />
    </div>
  </div>
</div>
