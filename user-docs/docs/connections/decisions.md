# Decision models

*New to connections? Start with the guide: [Connect an AI model](index.md).*

Decision models are small, fast models that answer simple questions about a piece of text, like "is this scene over?" or "which of these fits best?". They don't write replies. Lumiverse can use one to pick [expression](../characters/expressions.md) pictures and to review [Memory Cortex](../chatting/memory-cortex.md) notes, and extensions use them to make choices behind the scenes.

You only need one if you want one of those.

A decision model can choose an option, score text against an ordered rubric, or estimate the chance of yes.

## Add a connection

1. Open the **Connect** tab in the drawer and find **Decision models**.
2. Click **New Decision connection** and give it a **Name**.
3. Choose a **Provider**: **OpenRouter**, **NanoGPT**, **TypeSafe**, **Inception** or **NVIDIA NIM**.
4. Paste that provider's API key. For OpenRouter or NanoGPT you can instead click **Sign in with OpenRouter** or **Sign in with NanoGPT**, which saves a key for you.
5. Pick a model, or type its exact ID. Each provider suggests one, like `~typesafe/jev-latest` on OpenRouter.
6. Turn on **Set as default Decision connection** if extensions should use this connection when they don't pick one, then click **Create**.

Leave the API URL empty to use the provider's default. Signing in only works with the default URL.

<details markdown>
<summary>More about the connection settings</summary>

A custom URL should be a versioned base URL, such as `https://proxy.example/v1`. Changing the provider or endpoint clears the previous key unless you enter a new one. **Remove saved API key** clears a stored key. To replace the key on an existing OpenRouter or NanoGPT connection, save any other changes first, then sign in again.

Saved model IDs stay available even when the provider's model list no longer shows them. You can duplicate, reorder, edit, or delete connections separately from your chat connections.

Suggested models: OpenRouter `~typesafe/jev-latest`, NanoGPT `typesafe/jev-latest`, TypeSafe `jev-latest`, Inception `mercury-decide`, NVIDIA NIM `nvidia/nemotron-3.5-decision-8b`.

Inception uses its own `/v1/decisions` endpoint and lists only models that support it. NVIDIA NIM uses `/v1/systemone`. For the free Nemotron 3.5 Decision 8B preview, leave the API URL empty and use a key with preview access from the [NVIDIA Build model page](https://build.nvidia.com/nvidia/nemotron-3.5-decision-8b).

</details>

## Check the connection

**Test connection** checks that Lumiverse can reach the provider's model list. Some providers, like NanoGPT and NVIDIA NIM, show their list to anyone, so also use **Run sample decision (uses provider credits)**. It sends one small question to the saved model and confirms your key works with it.

## Review Memory Cortex notes

This is optional and off by default. In **Settings → Memory Cortex**, turn on **Review memory candidates** and pick your Decision connection. The model then checks the people, places and links Cortex extracts before they're saved. It adds requests.

If your server takes fewer tokens than the default of 16,384, set **Reviewer input limit (tokens)** to match. Cortex splits the work into smaller batches when needed.

## Use from extensions

Grant an extension its **Decisions** permission in the Extensions panel when you want it to inspect or use these connections. Extensions receive the results without receiving your API key. This release supports text and JSON input. Each extension determines how probabilities and confidence affect its behavior.
