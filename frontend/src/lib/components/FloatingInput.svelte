<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  interface Props extends HTMLInputAttributes {
    id: string;
    label: string;
    name?: string;
    value?: string;
    error?: string;
  }

  let {
    id,
    label,
    name = id,
    value = $bindable(''),
    error = undefined,
    type='text',
    class: className = '',
    ...rest
  }: Props = $props();
</script>

<div class="{className}">
  <div class="relative">
    <input
      {id}
      {type}
      {name}
      placeholder=" "
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      class="theme-input peer flex py-3 md:py-2 px-2 text-md md:text-sm rounded-md border-2 transition-all duration-200 outline-0 w-full
      {!!error ? 'border-[var(--color-error)]' : 'theme-border theme-focus'}"
      bind:value
      {...rest}
    />
    <label
      for={id}
      class="theme-surface pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 px-1 text-md md:text-sm transition-all duration-200 peer-focus:top-0 peer-focus:text-xs peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs
      {!!error ? 'theme-error' : 'theme-input-label'}"
    >
      {label}
    </label>
  </div>

  {#if error}
    <p id={`${id}-error`} class="theme-error text-xs mt-1 pt-1">{error}</p>
  {/if}
</div>
