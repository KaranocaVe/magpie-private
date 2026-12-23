// compactionRows: Codex's own compaction on the provider (#1099),
// where the wire carries it; show says when, for typed URLs. chatgpt: the
// ChatGPT subscription, whose other accounts may read an account's
// compaction too (poolReader, #7384); a key, Copilot or any other
// provider's is read by its writer alone
window.compactionRows = function (at, draft, show, chatgpt, sealed) {
  const [ntk, ncb] = tick(t("Codex compacts on this provider"), !!draft.nativeCompaction);
  ntk.classList.add("native-compaction");
  ncb.onchange = () => { draft.nativeCompaction = ncb.checked; };
  const row = chatgpt
    ? field(t("Compaction"), ntk, t("Codex's compaction is asked of this provider as Codex sent it, and the summary it seals goes back to Codex unchanged. Off, magpie writes the summary. A conversation compacted this way continues on the ChatGPT account that compacted it, or on another of your ChatGPT accounts when that one can't: another provider is refused with an error, never sent without the context."), t("A conversation compacted this way continues only on your ChatGPT accounts."))
    : field(t("Compaction"), ntk, t("Codex's compaction is asked of this provider as Codex sent it, and the summary it seals goes back to Codex unchanged. Off, magpie writes the summary. A conversation compacted this way continues only on this provider and account: another is refused with an error, never sent without the context."), t("A conversation compacted this way continues only on this provider and account."));
  if (sealed) row.push(...sealedTaskFields(draft));
  at.replaceWith(...row);
  const refresh = shownWhile(row, show);
  refresh();
  return refresh;
};

// These declarations are meaningful only on Responses providers.
function sealedTaskFields(draft) {
  const toggle = (key, cls, label, title, hint) => {
    const [box, checkbox] = tick(t(label), !!draft[key]);
    box.classList.add(cls);
    checkbox.onchange = () => { draft[key] = checkbox.checked; };
    return field(t(title), box, t(hint));
  };
  return [
    ...toggle("allowCrossProviderSealedTasks", "cross-provider-sealed-tasks", "Allow cross-provider sealed tasks", "Sealed task sharing",
      "Enable this only for providers that share the same sealing/decryption backend. Both the source and destination providers must opt in; off by default. A URL or API key alone cannot establish compatibility."),
    ...toggle("routesToOfficialCodexBackend", "official-codex-backend", "Routes to official OpenAI Codex backend", "Official Codex backend",
      "Enable only when this provider's upstream chain ultimately reaches OpenAI's official Codex backend. Other providers with the same declaration can exchange sealed Codex tasks; off by default."),
  ];
}
