<script lang="ts">
  import FloatingInput from "#lib/components/FloatingInput.svelte";
  import SubmitButton from "#lib/components/SubmitButton.svelte";
  import AuthCard from "#lib/components/AuthCard.svelte";

  import { enhance } from "$app/forms";
  import { refreshAll, goto } from "$app/navigation";
  import type { PageProps } from "./$types";
  import type { SubmitFunction } from "$app/forms";
  import { page } from "$app/state";
  import { fly, fade } from "svelte/transition";
  import CircleCheck from "@lucide/svelte/icons/circle-check";

  let { form }: PageProps = $props();

  let username: string = $derived(form?.username ?? "");
  let password: string = $state("");
  let status: "idle" | "loading" = $state("idle");

  let isAccountCreated: boolean = $state(false);

  const targetUrl = new URL(page.url.href);

  const handleSubmit: SubmitFunction = () => {
    status = "loading";

    return async({ result, update }) =>{
      if(result.type === "redirect") {
        goto(result.location);
      } else {
        status = "idle";
        await update();
      }
    }
  }

  // this toast logic is a bit messy, because i can just use session storage from the browser
  // but for the sake of learning something new wkwkwk.
  $effect(() => {
    if (page.state.accountCreated) {
      isAccountCreated = true;
      const timeout = setTimeout(() => {
        isAccountCreated = false;
        goto(targetUrl, {state: {...page.state, accountCreated: false}, replaceState: true, shallow: true});
      },4000);
      return () => clearTimeout(timeout);
    }
  });

  $effect(() => {
    const handlePageshow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        refreshAll();
      }
    };

    window.addEventListener("pageshow", handlePageshow);
    return () => window.removeEventListener("pageshow", handlePageshow);
  });
</script>

<div class="w-screen h-dvh flex justify-center items-center flex-col">
  {#if isAccountCreated}
    <div class="fixed inset-x-0 top-6 z-50 flex justify-center pointer-events-none">
      <div
        in:fly={{ y: 20, duration: 300 }}
        out:fade={{ duration: 300 }}
        class="theme-surface theme-text-primary-color p-4 rounded-full flex items-center justify-center gap-2"
      >
        <CircleCheck color="var(--color-primary)" size={18} /> Account created successfully!
      </div>
    </div>
  {/if}

  <AuthCard title="Let's dive to the " subtitle="Dive into various waves." coloredText="wave">
    <form method="POST" use:enhance={handleSubmit} class="w-11/12 md:w-full flex items-center p-8 md:p-0 flex-col gap-4">
      {#if form?.message}
        <p class="text-red-500 text-sm">{form.message}</p>
      {/if}
      <div class="flex flex-col gap-4 w-full">
        <FloatingInput id="username" name="username" label="Username" bind:value={username} error={form?.error?.username?.[0]} />
        <FloatingInput id="password" name="password" type="password" label="Password" bind:value={password} error={form?.error?.password?.[0]} />
      </div>

      <SubmitButton status={status} buttonText="Log In" />

      <p class="theme-text-secondary text-sm">New here? <a href="/auth/signup" class="theme-text-primary-color underline">Create an account</a></p>
    </form>
  </AuthCard>

</div>
