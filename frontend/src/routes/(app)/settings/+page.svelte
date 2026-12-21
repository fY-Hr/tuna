<script lang="ts">
	import { applyTheme, getTheme,  type Theme } from "#lib/helper/theme.ts";

	let theme = $state<Theme>(getTheme());
</script>
<h1 class="text-2xl font-semibold">Settings</h1>
{#each ["system", "light", "dark"] as const as option}
	<label>
		<input type="radio" name="theme" value={option} checked={theme === option} onchange={() => applyTheme(option)} />
		{option}
	</label>
{/each}
