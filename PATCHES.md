# Patches

Upstream packages with the local patches applied (see `patches/` on `master`).

## pi-auto-continue

- upstream: 0.4.1
- patch: 0001-silent-auto-retry-with-backoff.patch sha256:4ace811304f01d852f8a702b652bc928fb7c56dbf57373cbbefe104201d91bcf
- patch: 0002-session-scoped-waits.patch sha256:f075fab738e4497f1c78d23254bf190798f8d76854b5e027c75036a41c7b1417
- patch: 0003-wait-for-known-reset-and-parse-tilde.patch sha256:94f6b7528e40b613ab28d3ebca159f17b623c7adbcc3f32f468f89983015c10a
- patch: 0004-resume-after-transient-stream-failure.patch sha256:860007f03ec88d5ed434c0ca00000fe9ca72418cdf34b6a94be59261075235f0
- patch: 0005-keep-earlier-armed-wait.patch sha256:8169b7e506e16dd6ae2ed8478fed1a5a106019df3243c1d8b3eea059c8088911
- file: src/index.ts sha256:c210ec762713559b6126e07fdf67cf01f44c8691355e33f66ffbdb6c0c74b7c7
- file: src/pending-store.ts sha256:8895be6c68083eab31cba4e16044551d15b9b8c9ee989096ba5e8d6f62b7cbb8
- file: src/reset-parse.ts sha256:3a25f787ef13a4c99d60f7377911f0197b2786eb0c95850754a24be376407243
- file: src/util.ts sha256:93f5c69709d58183a035a4b6fcc263e37109ee324c33ced725818e199f7e5e49

## pi-better-goal

- upstream: 0.18.3
- patch: 0002-recover-plain-language-goals.patch sha256:71bcaafb8af8eef1f61457e3cea9f14ec65b663b2c256ca9af1fb5bf9f917aca
- patch: 0003-usage-limit-not-no-progress.patch sha256:7ffe9cab0b741f7e6f0238e1cf5b20930b041ebbe3a1a14665978b0e546ad9ab
- patch: 0004-usage-limit-reset-hint.patch sha256:dc1ee2e3378255030a769901aad8237b545d802b07845be827983162d4dbb1c2
- patch: 0005-hold-on-authentication-failure.patch sha256:d0778bce5028f9415df4872088ffc8ff07c21eae6ea75a20a027c48a0d227187
- patch: 0006-idle-only-turns-back-off.patch sha256:89d17e6396475c0e4d90a6bc8734aaf01caa8ff8a5f932d1fae780b09acde3bf
- patch: 0007-release-stale-no-progress-hold.patch sha256:34e08767d6f9da2be39701b68c1e3a35af5416877f81622137e55ecc5199a3fa
- patch: 0008-standing-goal-not-completed-by-tool.patch sha256:6804701ff8b28404289ee49356e53e304c991056662d33dd75a55e48f18e66c8
- patch: 0009-tighten-auth-and-standing-goal-matchers.patch sha256:4792317e77a50620b48635c3ed79ffca107d6fb236713efd38d3fb671913b3b4
- patch: 0010-keep-text-only-turns-and-hold-semantics.patch sha256:b57aa76170be7759d05dc5718850b4e102b6831c2b7ab79776963592123e6033
- file: src/continuation.ts sha256:faee944ff470f05471ad734b5516ba34d2ee8110313a77d909b2f7fe0ae82ddc
- file: src/goal-state.ts sha256:30bf8c95e0a950e88299121877e51287ffc83d1bf23652da11fc651dfd9e5aa3
- file: src/index.ts sha256:a197bad42fa080dd1c685431a0feee6ddce833cf9c83126c5d3d95e7c390339b
- file: src/provider-limit.ts sha256:5d748fce2cde64c203f303f3b54a704d2548fa2090056a336351cf4c77dd1a03

## pi-better-subagents

- upstream: 0.41.0
- patch: 0001-permission-hold-reported-failures.patch sha256:5d8c10e1cc217a715d2ba334bcb9a66593b170e4bf7a4de66a4cba0e4829ecd6
- patch: 0003-readable-bash-failure-summary.patch sha256:85183521283c57b0ce03a7a80cb484b9b265fcb5401152cc71904ea79df09b8f
- patch: 0004-count-fix-loop-failures-per-edit-epoch.patch sha256:1c2ee7e2302255f8ad29970583c17cce6bc9c43c57102d1569647f33b97c9e69
- patch: 0005-preflight-failure-cause-in-exit-summary.patch sha256:d62953c0a718a21cfa5fbc6fc27e72a022534152ec19d833cd816802b4ac2bbc
- patch: 0006-mask-bash-summary-secrets.patch sha256:a810c05ba3140fbbd9e0bf8030d59c548e21539fce8f58bbc62152d845f7a12b
- patch: 0007-linear-bash-summary-tail.patch sha256:3f1f8176b9052cd4e32fe5f13675240b93473370069c8c52090313bde73dcf31
- file: finalization.ts sha256:2675b78cda7f7b1a9f714fca7420433194b2d461552f5089a1a974aab3034097
- file: incident-model.ts sha256:bfaf78428d2a7cec3a4523568c5057f8d2fe3fa265fbbd880b0f9a7e339ddc5e
- file: shared-failure-observations.ts sha256:7cdac22f339658f3e4fc4b3d0be4f8c5453f11ff7b74c91e0d3991c030384459
- file: tools.ts sha256:d93a55a95ccdd9b7354a4b1047933bd1b58ccd1a647c9a933dcd8eefd318d909

## pi-loop-monitor

- upstream: 0.2.8
- patch: 0001-no-wake-for-monitor-started.patch sha256:945fa40dc72ce166a9a01d8184a1c57f8e496114ffa560c7f3488489e03c017a
- patch: 0002-unlimited-maxfires-and-quiet-monitor-timeout.patch sha256:c8df19ff74a4fe765673fa82b7ca176efa3043f4ed9121667d6ad50f31e1108a
- patch: 0003-wake-age-note.patch sha256:3f3e0f02dee43c13ecd9566a24b83b267d444192588e43063e6684554ce1b627
- patch: 0004-provider-limit-stand-down.patch sha256:5b563c45a3ad41aa3565202335b045ce43ab75b98da8b2db8bed9de5276e4149
- patch: 0005-hold-queued-wakes-during-provider-limit.patch sha256:1bd85c703bb901cb5ed9335f0552b7fe1bc28bc726cae7797b3bc2e8474ab1ca
- file: dist/index.js sha256:545762ddee205ce48e8bd1f1101c071ea5eab7686cc9a8a2f77a1c0bffa1c08f
- file: dist/runtime/notification-runtime.js sha256:2b201ca1f158872789c3af7657df3ee1417b08d40201d0f73276ea35ca88c43d
- file: dist/tools/loop-tools.js sha256:a5cb492b01c1bf9c1e23fb5c306a5d97ec45839c36c3642eaee43c9453b8cf2c
- file: dist/tools/monitor-tools.js sha256:f5be551003eb9d10cb05c57638d4be97d9a0cdfaf4b4ece89192a97f83d4c6c1

## pi-codex-native

- upstream: 0.3.13
- patch: 0001-terminal-limit-message-from-event-payload.patch sha256:835ea3c8e65081989a0da17c0bd87008ad96cbc110ce80019a87a9bbe3d1b6fb
- patch: 0002-classify-token-revoked-as-authentication.patch sha256:5372f4e1ecd8122efc33b1b742395b8c9804fb99c2ef9a75ac53f63b666e8f33
- patch: 0003-throttling-budget-error-keeps-cause.patch sha256:9d697ae8a4151a00b04332e53a8c92ce88638da980a7df2e55cdc08b4646c9c2
- patch: 0004-skip-doomed-prewarm-and-second-send.patch sha256:87148b6f780b122a03b5e45a34ec6619907a5b1c488f7dc216c3b511adab3a3f
- file: src/provider/diagnostic-failure.ts sha256:6d46741df199ac5c7fdc2ec634b4139067c2907cf27d31799fa2b763b2130cfd
- file: src/provider/stream-events.ts sha256:e4992e87c6e24f2f656eff496a1af5668131e4ac1be6dd880ed448e2bf59abca
- file: src/provider/transport-recovery.ts sha256:e57a4bfb14de81ef7943d1e4b3c89c8c7b32a36d4cc605cc90014dbf48180175
