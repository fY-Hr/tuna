<script lang="ts">
  import type { LayoutProps } from './$types';
  import { page } from '$app/state';
  import TunaIcon from "#lib/components/icons/TunaIcon.svelte"
  import TunaIconOpen from "#lib/components/icons/TunaIconOpen.svelte"


  const isLoginPage = $derived(page.url.pathname === '/auth/login');

  let { children }: LayoutProps = $props();
</script>

<div class="theme-background w-screen h-screen overflow-hidden">
  <div class="absolute top-2 md:top-auto left-12 mr-12 z-10 md:bottom-0 md:left-10 md:mr-10">
		{#if isLoginPage}
			<TunaIconOpen classProp="w-50 md:w-md md:h-md theme-icon-primary" width={400} height={400} />
		{:else}
			<TunaIcon classProp="w-50 md:w-md md:h-md theme-icon-primary" width={400} height={400} />
		{/if}
  </div>
  <div class="z-20 absolute">
    {@render children()}
  </div>
</div>
