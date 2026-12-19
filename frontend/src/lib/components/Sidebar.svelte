<script lang="ts">
  import { page } from '$app/state';
  import Bubbles from '@lucide/svelte/icons/bubbles';
  import WavesHorizontal from '@lucide/svelte/icons/waves-horizontal';
  import Settings from '@lucide/svelte/icons/settings';
  import UserRound from '@lucide/svelte/icons/user-round';
  import TunaIcon from '#lib/components/icons/TunaIcon.svelte';
  import SidebarNavItem from '#lib/components/SidebarNavItem.svelte';

  interface Props {
    username: string;
  }

  let { username }: Props = $props();
</script>

<aside class="[grid-area:sidebar] hidden md:block" aria-label="sidebar">
  <nav class="flex flex-col p-4 gap-5 h-full" aria-label="left">
    <div class="flex justify-between items-center theme-background-secondary rounded-l-xl rounded-r-3xl p-2 px-3">
      <div class="flex items-center gap-2">
        <TunaIcon classProp="theme-icon-primary" width={20} height={20} />
        <p class="text-[1rem]">tuna</p>
      </div>
    </div>

    <div class="rounded-xl flex flex-col gap-4">
      <div class="flex flex-col gap-1">
        <p class="text-xs theme-text-secondary">Feeds</p>
        <SidebarNavItem href="/home" label="For you" active={page.url.pathname === '/home'}>
          <Bubbles classProp="theme-icon-secondary" width={16} height={16} />
        </SidebarNavItem>
        <SidebarNavItem href="/following" label="Following" active={page.url.pathname === '/following'}>
          <WavesHorizontal classProp="theme-icon-secondary" width={16} height={16} />
        </SidebarNavItem>
      </div>
      <div class="flex flex-col gap-1">
        <p class="text-xs theme-text-secondary">You</p>
        <SidebarNavItem href={`/u/${username}`} label="Profile" active={page.url.pathname === `/u/${username}`}>
          <UserRound classProp="theme-icon-secondary" width={16} height={16} />
        </SidebarNavItem>
      </div>
      <div class="flex flex-col gap-1">
        <p class="text-xs theme-text-secondary">Others</p>
        <SidebarNavItem href="/settings" label="Settings" active={page.url.pathname === '/settings'}>
          <Settings classProp="theme-icon-secondary" width={16} height={16} />
        </SidebarNavItem>
      </div>
    </div>
  </nav>
</aside>
