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
  class="w-full md:py-2 py-3 font-semibold bg-[#7BA0FF] text-white rounded-full transition-all duration-100 hover:cursor-pointer hover:bg-white hover:text-[#7BA0FF] border-2 border-[#7BA0FF] flex justify-center"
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
