<script lang="ts">
  import type { LayoutProps } from "./$types";
  import Sidebar from "#lib/components/Sidebar.svelte";

  const { children, data }: LayoutProps = $props();
</script>

<div class="grid min-h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto]
            [grid-template-areas:'top'_'content'_'bottom']
            md:grid-rows-[minmax(0,1fr)] md:grid-cols-[248px_minmax(0,1fr)] md:[grid-template-areas:'sidebar_content']
            theme-background"
>
  <header class="[grid-area:top] flex items-center justify-between px-7 md:hidden">
    <nav aria-label="top">
      <h1>navbar</h1>
    </nav>
  </header>

  <Sidebar username={data.user.username}/>

  <div class="[grid-area:content] min-h-0 min-w-0 h-full lg:grid lg:grid-cols-[minmax(0,1fr)_320px]">
    <main class="min-h-0 min-w-0 h-full p-4 pb-0 flex flex-col items-center">
      {@render children()}
    </main>

    <aside class="hidden lg:block" aria-label="search-suggestions">
      <h1>suggestion-search</h1>
    </aside>
  </div>

  <nav class="[grid-area:bottom] flex items-center justify-between md:hidden" aria-label="bottom">
    <h1>bottom nav</h1>
  </nav>
</div>
