<script lang="ts">
  import type { LayoutProps } from "./$types";
  import Sidebar from "#lib/components/Sidebar.svelte";

  const { children, data }: LayoutProps = $props();
</script>

<div class="grid min-h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr_auto]
            [grid-template-areas:'top'_'main'_'bottom']
            md:grid-rows-none md:grid-cols-[280px_minmax(0,1fr)] md:[grid-template-areas:'sidebar_main']
            lg:grid-rows-none lg:grid-cols-[280px_minmax(0,1fr)_320px] lg:[grid-template-areas:'sidebar_main_right']
            theme-background"
>
  <header class="[grid-area:top] flex items-center justify-between px-7 md:hidden">
    <nav aria-label="top">
      <h1>navbar</h1>
    </nav>
  </header>

  <Sidebar username={data.user.username}/>

  <main class="[grid-area:main] min-w-0 p-4">
    {@render children()}
  </main>

  <aside class="[grid-area:right] hidden lg:block" aria-label="search-suggestions">
    <h1>suggestion-search</h1>
  </aside>
  <nav class="[grid-area:bottom] flex items-center justify-between md:hidden" aria-label="bottom">
    <h1>bottom nav</h1>
  </nav>
</div>
