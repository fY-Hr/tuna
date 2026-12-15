<script lang="ts">
  import type { LayoutProps } from "./$types";

  const { children }: LayoutProps = $props();
</script>

<div>
  <div>
    {@render children()}
  </div>
</div>
