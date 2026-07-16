<script lang="ts">
    import { enhance } from "$app/forms";

    let counter: number = $state(0);
</script>

<h1 class="h1">Welcome to BioPACIFIC MIP Summer School 2026</h1>
<h1>This is our robot API frontend</h1>
<p>Counter: {counter}</p>
<button onclick={() => counter = counter+1}>Increase Count</button>

<form
method="POST"
action="?/apiCheck"
use:enhance={(formData) => {}}
>
    <button type="submit">Submit Form</button>
    <input name="Test" type="hidden" value="Test Value" />
</form>


<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<style lang="scss">
    .h1 {
        color: navy;
    }
</style>
