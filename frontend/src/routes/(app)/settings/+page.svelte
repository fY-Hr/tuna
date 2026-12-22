<script lang="ts">
	import { applyTheme, getTheme,  type Theme } from "#lib/helper/theme.ts";
	import Sun from "@lucide/svelte/icons/sun"
	import Moon from "@lucide/svelte/icons/moon"
	import Laptop from "@lucide/svelte/icons/laptop"

	let theme = $state<Theme>(getTheme());

	function changeTheme(selectedTheme: Theme) {
  	const updateTheme = () => {
      applyTheme(selectedTheme);
      theme = selectedTheme;
    };

    if (document.startViewTransition) {
      document.startViewTransition(updateTheme);
    } else {
      updateTheme();
    }
	}
</script>
<div class="container h-full flex flex-col">
  <h1 class="text-2xl font-semibold h-1/16">Settings</h1>
  <div class="w-full flex flex-col gap-3 rounded-t-3xl h-15/16 overflow-auto p-4 pb-0 theme-border border">
    <span class="text-sm font-semibold theme-text-secondary">Appearance</span>
    <div class="w-full theme-surface rounded-xl p-2 px-3 flex justify-between items-center">
      <span class="text-sm">Theme preferences</span>
      <div class="flex items-center border rounded-lg theme-border theme-background overflow-hidden">
        <button
          class:menu-active={theme === "light"}
          class="border-r theme-border p-2 hover:bg-(--color-primary) hover:cursor-pointer"
          onclick={() => changeTheme("light")}
          title="Light theme"
        >
          <Sun size={16} />
        </button>
        <button
          class:menu-active={theme === "dark"}
          class="border-r theme-border p-2 hover:bg-(--color-primary) hover:cursor-pointer"
          onclick={() => changeTheme("dark")}
          title="Dark theme"
        >
          <Moon size={16} />
        </button>
        <button
          class:menu-active={theme === "system"}
          class="p-2 hover:bg-(--color-primary) hover:cursor-pointer"
          onclick={() => changeTheme("system")}
          title="System theme"
        >
          <Laptop size={16} />
        </button>
      </div>
    </div>
  </div>
</div>
