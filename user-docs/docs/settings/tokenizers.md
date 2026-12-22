---
title: Tokenizers
---

# Tokenizers

*New to connections? Start with the guide: [Connect an AI model](../connections/index.md).*

AI models read text in small pieces called tokens. A tokenizer counts them, so Lumiverse can tell how much of the model's memory (its context) your prompt fills. Lumiverse picks one for each model by itself. You only need this page if a token count looks wrong for a model you use.

---

## Check a count

Under **Test Tokenizer**, paste some text in **Text to tokenize** and click **Run Test**. You see **Tokens**, **Chars** and **Chars/Token**.

To see which tokenizer a model gets, use **Test Pattern Matching**: enter a **Model ID** and click **Run Test**.

---

## Add a tokenizer from Hugging Face

Many open models publish their tokenizer on Hugging Face.

1. Under **Add from a HuggingFace model**, paste the model's address, like `https://huggingface.co/owner/model`, or just `owner/model`.
2. Click **Resolve**. Lumiverse checks it loads and counts tokens.
3. Leave **Automatically use this tokenizer for matching model IDs** on to use it for that model.
4. Click **Add tokenizer**.

For gated or private models, save a Hugging Face token under **HuggingFace Access** first.

---

<details markdown>
<summary>Tokenizer Configs and Model Patterns</summary>

- **Tokenizer Configs** lists every tokenizer. Built-in ones are marked **built-in**. **Add Tokenizer** makes one by hand from a **Config JSON**.
- **Model Patterns** are rules (regular expressions) that match model IDs to a tokenizer. A higher **Priority** is checked first. **Add Pattern** makes a new rule.
- **Advanced — add manually** covers OpenAI, custom tiktoken and approximate tokenizers.

</details>
