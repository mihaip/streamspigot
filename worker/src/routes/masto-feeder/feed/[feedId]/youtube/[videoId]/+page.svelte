<script lang="ts">
    import "lite-youtube-embed/src/lite-yt-embed.css";
    import {onMount} from "svelte";
    import type {PageProps} from "./$types";

    let {data}: PageProps = $props();

    onMount(() => {
        import("lite-youtube-embed/src/lite-yt-embed.js");
    });
</script>

<svelte:head>
    <title>{data.title}</title>
</svelte:head>

<lite-youtube
    videoid={data.videoId}
    title={data.title}
    playlabel={`Play: ${data.title}`}>
    {#if data.channel}
        <span class="channel">{data.channel}</span>
    {/if}
</lite-youtube>

<style>
    :global(html),
    :global(body) {
        margin: 0;
        padding: 0;
        height: 100%;
        background: white;
    }
    @media (prefers-color-scheme: dark) {
        :global(html),
        :global(body) {
            background: black;
        }
    }
    :global(body) {
        display: flex;
        align-items: center;
        justify-content: center;
    }
    :global(lite-youtube) {
        width: 100%;
        max-width: 100%;
    }
    .channel {
        position: absolute;
        top: 50px;
        left: 20px;
        right: 20px;
        z-index: 2;
        overflow: hidden;
        color: #eee;
        font: 13px/1.4 Roboto, Arial, Helvetica, sans-serif;
        text-shadow: 0 0 2px #000;
        white-space: nowrap;
        text-overflow: ellipsis;
        pointer-events: none;
    }
    :global(lite-youtube.lyt-activated) .channel {
        display: none;
    }
</style>
