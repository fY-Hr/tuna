<script lang="ts">
  import { page } from '$app/state';

  import Bubbles from '@lucide/svelte/icons/bubbles';
  import WavesHorizontal from '@lucide/svelte/icons/waves-horizontal';
  import WavesVertical from '@lucide/svelte/icons/waves-vertical';
  import Settings from '@lucide/svelte/icons/settings';
  import UserRound from '@lucide/svelte/icons/user-round';
  import ChevronsLeft from '@lucide/svelte/icons/chevrons-left';

  import TunaIcon from '#lib/components/icons/TunaIcon.svelte';
  import SidebarNavItem from '#lib/components/SidebarNavItem.svelte';
  import LogOutButton from './LogOutButton.svelte';
  import CreateWaveButton from './CreateWaveButton.svelte';


  interface Props {
    username: string;
  }

  let { username }: Props = $props();


</script>

<aside class="[grid-area:sidebar] hidden md:block border-r theme-border" aria-label="sidebar">
  <nav class="h-full p-4 flex flex-col justify-between" aria-label="left">
    <div class="flex flex-col gap-5 h-full">
      <div class="flex justify-between items-center theme-background-secondary rounded-l-xl rounded-r-3xl p-2 px-3">
        <div class="flex items-center gap-2">
          <TunaIcon classProp="theme-icon-primary" width={20} height={20} />
          <p class="text-[1rem]">tuna</p>
        </div>
        <div class="flex items-center w-1/6 h-full theme-primary rounded-full cursor-pointer justify-center hover:brightness-90 transition duration-150">
          <ChevronsLeft color="var(--color-on-primary)" width={16} height={16} />
        </div>
      </div>

      <div class="rounded-xl flex flex-col gap-4">
        <div class="flex flex-col gap-1">
          <p class="text-xs theme-text-secondary">Feeds</p>
          <SidebarNavItem href="/home" label="For you" active={page.url.pathname === '/home'}>
            <Bubbles width={16} height={16} />
          </SidebarNavItem>
          <SidebarNavItem href="/following" label="Following" active={page.url.pathname === '/following'}>
            <WavesHorizontal width={16} height={16} />
          </SidebarNavItem>
          <SidebarNavItem href="/stream" label="Stream" active={page.url.pathname === '/stream'}>
            <WavesVertical width={16} height={16} />
          </SidebarNavItem>
        </div>
        <div class="flex flex-col gap-1">
          <p class="text-xs theme-text-secondary">You</p>
          <SidebarNavItem href={`/u/${username}`} label="Profile" active={page.url.pathname === `/u/${username}`}>
            <UserRound width={16} height={16} />
          </SidebarNavItem>
        </div>
        <div class="flex flex-col gap-1">
          <p class="text-xs theme-text-secondary">Others</p>
          <SidebarNavItem href="/settings" label="Settings" active={page.url.pathname === '/settings'}>
            <Settings width={16} height={16} />
          </SidebarNavItem>
          <LogOutButton classProp="flex items-center gap-2 hover:bg-(--color-background-secondary) p-1 px-3 rounded-lg transition-all duration-50 hover:cursor-pointer w-full text-left">
            <span class="theme-error">Logout</span>
          </LogOutButton>
        </div>
      </div>
    </div>
    <CreateWaveButton
      classProp="flex items-center gap-2 theme-button-primary p-2 rounded-full hover:cursor-pointer px-3 hover:brightness-90"
      text="New wave"
    />
  </nav>
</aside>
