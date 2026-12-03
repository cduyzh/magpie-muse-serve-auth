# Sandbox tests

Run Magpie against this plugin in an isolated HOME so the real Magpie,
agents, and sign-ins are never touched (Magpie docs, "Testing").

```bash
sb=$(mktemp -d)
HOME="$sb" XDG_CONFIG_HOME="$sb/.config" XDG_CACHE_HOME="$sb/.cache" \
  magpie plugin add ./magpie-muse-serve-auth
HOME="$sb" XDG_CONFIG_HOME="$sb/.config" XDG_CACHE_HOME="$sb/.cache" \
  magpie plugin list
HOME="$sb" XDG_CONFIG_HOME="$sb/.config" XDG_CACHE_HOME="$sb/.cache" \
  magpie plugin models muse
```

Expected in the sandbox:

- `magpie plugin` lists the plugin and shows its hooks loading.
- `magpie plugin models muse` lists the visible models from
  `src/models/models.json` (`muse-wonder-1.0`, `muse-wonder-full-1.0`,
  `muse-spark-1.3/1.2/1.1`) and does NOT list `-contributor` models.
- Hook errors and plugin output appear prefixed `plugin: …`.

Do NOT sign in to a real account inside the sandbox unless that is the
explicit purpose of the run, and never use a main account for a live test
(see `test/live/README.md`).
