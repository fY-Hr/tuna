<script lang="ts">
  import FloatingInput from "#lib/components/FloatingInput.svelte";
  import SubmitButton from "#lib/components/SubmitButton.svelte";
  import AuthCard from "#lib/components/AuthCard.svelte";

  import { enhance } from "$app/forms";
  import { refreshAll } from "$app/navigation";
  import type { PageProps } from "./$types";
  import type { SubmitFunction } from "$app/forms";
  import { goto } from "$app/navigation";

  let { form }: PageProps = $props();

  let username: string = $derived(form?.username ?? "");
  let email: string = $derived(form?.email ?? "");
  let password: string = $state("");
  let confirmPassword: string = $state("");
  let isPasswordMatch: boolean = $derived(password === confirmPassword);
  let status: "loading" | "idle" = $state("idle");

  const handleSubmit: SubmitFunction = () => {
    status = "loading";

    return async({ result, update }) =>{
      if(result.type === "redirect") {
				goto(result.location, { state: {accountCreated: true}})
      } else {
        status = "idle";
        await update();
      }
    }
  }

  $effect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if(event.persisted) {
        refreshAll();
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  });
</script>

<div class="w-screen h-dvh flex justify-center items-center">
  <div class="theme-surface theme-text-primary w-full h-full flex flex-col justify-end items-center md:h-auto md:w-2xl md:flex-row md:items-stretch md:rounded-xl md:p-2 md:pb-0 md:shadow-xl">

    <AuthCard title="Welcome to " subtitle="Dive into various waves" coloredText="tuna" open={true}>

      <form method="POST" use:enhance={handleSubmit} class="w-11/12 md:w-full flex items-center p-8 md:p-0 flex-col gap-4">
        {#if form?.message}
          <p class="text-red-500 text-sm">{form.message}</p>
        {/if}
        <div class="flex flex-col gap-4 w-full">
          <FloatingInput id="username" name="username" label="Username" bind:value={username} error={form?.errors?.username?.[0]} />
          <FloatingInput id="email" name="email" label="Email" bind:value={email} error={form?.errors?.email?.[0]} />
          <FloatingInput id="password" name="password" type="password" label="Password" bind:value={password} error={form?.errors?.password?.[0]} />
          <FloatingInput id="confirmPassword" name="confirmPassword" type="password" label="Confirm Password" bind:value={confirmPassword} error={confirmPassword.length > 0 && !isPasswordMatch ? "Passwords do not match" : (isPasswordMatch ? undefined : form?.errors?.confirmPassword?.[0])} />
        </div>

        <SubmitButton status={status} buttonText="Sign Up" />

        <p class="theme-text-secondary text-sm">Already have an account? <a href="/auth/login" class="theme-text-primary-color underline">Log in</a></p>
      </form>

    </AuthCard>
  </div>
</div>
