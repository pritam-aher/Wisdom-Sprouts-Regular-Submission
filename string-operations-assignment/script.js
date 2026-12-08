(() => {
  const textInput = document.querySelector("#textInput");
  const characterInput = document.querySelector("#characterInput");
  const result = document.querySelector("#result");
  const status = document.querySelector("#status");
  const operations = document.querySelector("#operations");
  const vowels = new Set(["a", "e", "i", "o", "u"]);

  function runOperation(name, value) {
    const trimmed = value.trim();
    const words = trimmed ? trimmed.split(/\s+/u) : [];
    switch (name) {
      case "vowels": return `Vowels: ${(value.match(/[aeiou]/giu) || []).length}`;
      case "palindrome": {
        const normalized = value.toLocaleLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
        return normalized ? (normalized === [...normalized].reverse().join("") ? "Yes — this is a palindrome." : "No — this is not a palindrome.") : "Enter at least one letter or number to check.";
      }
      case "first-word": return words[0] || "No word found.";
      case "hyphenate": return value.trim().replace(/\s+/gu, "-");
      case "split": return JSON.stringify(words, null, 2);
      case "title": return value.toLocaleLowerCase().replace(/(^|\s)(\p{L})/gu, (_, space, letter) => space + letter.toLocaleUpperCase());
      case "manual-reverse": { let reversed = ""; for (let i = value.length - 1; i >= 0; i--) reversed += value[i]; return reversed; }
      case "occurrences": {
        const character = characterInput.value;
        if (!character) return "Enter one character in the optional box first.";
        let count = 0;
        for (const item of value) if (item.toLocaleLowerCase() === character.toLocaleLowerCase()) count++;
        return `Occurrences of “${character}”: ${count}`;
      }
      case "alphanumeric": return value.replace(/[^\p{L}\p{N}\s]/gu, "");
      case "same-ends": {
        const chars = [...trimmed];
        return chars.length ? (chars[0].toLocaleLowerCase() === chars.at(-1).toLocaleLowerCase() ? "Yes — the first and last characters match." : "No — the first and last characters do not match.") : "Enter some text to check.";
      }
      case "capitalize": return value.toLocaleUpperCase();
      case "lowercase": return value.toLocaleLowerCase();
      case "consonants": return `Consonants: ${(value.match(/[b-df-hj-np-tv-z]/giu) || []).length}`;
      case "reverse-words": return words.reverse().join(" ");
      case "sort": return [...value].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" })).join("");
      case "reverse-sentence": return words.reverse().join(" ");
      default: return "Unknown operation.";
    }
  }

  operations.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-operation]");
    if (!button) return;
    const value = textInput.value;
    if (!value.trim()) {
      result.textContent = "Please enter some text first.";
      status.textContent = "Input needed";
      textInput.focus();
      return;
    }
    result.textContent = runOperation(button.dataset.operation, value);
    status.textContent = button.textContent;
  });

  document.querySelector("#clearButton").addEventListener("click", () => {
    textInput.value = "";
    characterInput.value = "";
    result.textContent = "Your result will appear here.";
    status.textContent = "Ready";
    textInput.focus();
  });
})();
