<script lang="ts">
    import type {Status} from "@/lib/status";
    import StatusDisplay from "./StatusDisplay.svelte";

    let {
        statuses,
        includeStatusJson = false,
    }: {
        statuses: Status[];
        includeStatusJson?: boolean;
    } = $props();
</script>

{#each statuses as status (status.id)}
    <article class="feed-item">
        <h1 class="articleTitle">
            <a href={status.permalink} rel="external">{status.titleText}</a>
        </h1>
        <div class="articleBody">
            <StatusDisplay {status} {includeStatusJson} />
        </div>
    </article>
{/each}
