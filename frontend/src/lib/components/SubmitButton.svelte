<script lang="ts">
  import Loader from "@lucide/svelte/icons/loader";

  let {
    status,
    buttonText
  }: {
    status: "loading" | "idle";
    buttonText: string;
  } = $props();

</script>

<button
  class="theme-button theme-primary w-full md:py-2 py-3 font-semibold text-white rounded-full transition-all duration-100 hover:cursor-pointer theme-border border-2 flex justify-center"
  disabled={status === "loading"}
>
  {#if status == "loading"}
    <div class="flex h-full items-center text-sm">
      <Loader class="animate-spin" size={18}/>
    </div>
  {:else}
    {buttonText}
  {/if}
</button>
