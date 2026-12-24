<script lang="ts">
  import type { PageProps } from "./$types";

  const { data }: PageProps = $props()
</script>
<h1>This is profileee</h1>
<p>and your email is {data.user.email}</p>
