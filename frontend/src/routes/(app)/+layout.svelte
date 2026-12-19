<script lang="ts">
  import type { LayoutProps } from "./$types";

  const { children }: LayoutProps = $props();
</script>

<div class="grid min-h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr_auto]
            [grid-template-areas:'top'_'main'_'bottom']
            md:grid-rows-none md:grid-cols-[280px_minmax(0,1fr)_320px] md:[grid-template-areas:'sidebar_main_right']
            theme-background"
>
  <header class="[grid-area:top] flex items-center justify-between px-7 md:hidden">
    <nav aria-label="top">
      <h1>navbar</h1>
    </nav>
  </header>

  <aside class="[grid-area:sidebar] hidden md:block" aria-label="sidebar">
    <nav class="flex flex-col p-7 gap-7" aria-label="left">
      <div class="flex justify-between items-center">
        <h1>tuna</h1>
      </div>
      <div class="">

      </div>
    </nav>
  </aside>

  <main class="[grid-area:main] min-w-0 p-4">
    {@render children()}
  </main>

  <aside class="[grid-area:right] hidden md:block" aria-label="search-suggestions">
    <h1>suggestion-search</h1>
  </aside>
  <nav class="[grid-area:bottom] flex items-center justify-between md:hidden" aria-label="bottom">
    <h1>bottom nav</h1>
  </nav>
</div>
