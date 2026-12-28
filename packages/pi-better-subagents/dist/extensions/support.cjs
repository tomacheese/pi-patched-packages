"use strict";
const { createRequire } = require("node:module");
const { pathToFileURL } = require("node:url");
const { join } = require("node:path");
module.exports = function load(root, peers) {
  const __location = file => {
    const path = join(root, file);
    return { url: pathToFileURL(path).href, resolve: name => pathToFileURL(createRequire(path).resolve(name)).href };
  };
  const native = createRequire(join(root, "support"));
  const require = name => Object.hasOwn(peers, name) ? peers[name] : native(name);
  const module = { exports: {} };
  const exports = module.exports;
  var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// catalog-host-admission.ts
var catalog_host_admission_exports = {};
__export(catalog_host_admission_exports, {
  catalogHostAuthority: () => catalogHostAuthority,
  closeCatalogHost: () => closeCatalogHost,
  createCatalogHostAdapter: () => createCatalogHostAdapter,
  noteCatalogHostContext: () => noteCatalogHostContext,
  overlayDigest: () => overlayDigest,
  prepareCatalogHostGrant: () => prepareCatalogHostGrant
});

// shared-windows-native.mjs
var import_node_fs = require("node:fs");
var import_node_net = require("node:net");
var import_node_module = require("node:module");
var import_node_path = require("node:path");
function windowsSystemRoot(env = process.env) {
  const key2 = Object.keys(env).find((name) => name.toUpperCase() === "SYSTEMROOT");
  const root = key2 && env[key2];
  if (!root)
    throw new Error("Windows runtime requires the SystemRoot environment variable");
  return root;
}
function loadWindowsApi() {
  const require2 = (0, import_node_module.createRequire)(__location("shared-windows-native.mjs").url);
  let binding;
  try {
    binding = require2.resolve("@koromix/koffi-win32-x64");
  } catch {
    binding = (0, import_node_module.createRequire)(require2.resolve("pi-better-server/package.json")).resolve("@koromix/koffi-win32-x64");
  }
  const ffi = require2(binding);
  const system = (0, import_node_path.join)(windowsSystemRoot(), "System32");
  const kernel = ffi.load((0, import_node_path.join)(system, "kernel32.dll"));
  const security = ffi.load((0, import_node_path.join)(system, "advapi32.dll"));
  return {
    ffi,
    kernel,
    security,
    openProcess: kernel.func("void *OpenProcess(uint32_t access, int inherit, uint32_t pid)"),
    terminate: kernel.func("int TerminateProcess(void *process, uint32_t code)"),
    createJob: kernel.func("void *CreateJobObjectW(void *attributes, void *name)"),
    setJob: kernel.func("int SetInformationJobObject(void *job, int kind, void *limits, uint32_t size)"),
    assignJob: kernel.func("int AssignProcessToJobObject(void *job, void *process)"),
    self: kernel.func("void *GetCurrentProcess()"),
    close: kernel.func("int CloseHandle(void *handle)"),
    processTimes: kernel.func("int GetProcessTimes(void *process, void *created, void *exited, void *kernel, void *user)"),
    lastError: kernel.func("uint32_t GetLastError()"),
    makePipe: kernel.func("void *CreateNamedPipeW(str16 name, uint32_t access, uint32_t mode, uint32_t instances, uint32_t outSize, uint32_t inSize, uint32_t timeout, void *attributes)"),
    openPipe: kernel.func("void *CreateFileW(str16 path, uint32_t access, uint32_t share, void *security, uint32_t disposition, uint32_t flags, void *templateFile)"),
    handleSecurity: security.func("uint32_t GetSecurityInfo(void *handle, int kind, uint32_t info, void *owner, void *group, void *dacl, void *sacl, void *descriptor)"),
    connectPipe: kernel.func("int ConnectNamedPipe(void *pipe, void *overlapped)"),
    event: kernel.func("void *CreateEventW(void *attributes, int manual, int initial, void *name)"),
    wait: kernel.func("uint32_t WaitForSingleObject(void *event, uint32_t timeout)"),
    overlappedResult: kernel.func("int GetOverlappedResult(void *pipe, void *overlapped, void *transferred, int wait)"),
    cancel: kernel.func("int CancelIoEx(void *pipe, void *overlapped)"),
    fileDescriptor: ffi.load(process.execPath).func("int uv_open_osfhandle(void *handle)"),
    free: kernel.func("void *LocalFree(void *block)"),
    tokenInformation: security.func("int GetTokenInformation(void *token, int kind, void *data, uint32_t size, void *needed)"),
    openProcessToken: security.func("int OpenProcessToken(void *process, uint32_t access, void *token)"),
    fileSecurity: security.func("uint32_t GetNamedSecurityInfoW(str16 name, int kind, uint32_t info, void *owner, void *group, void *acl, void *sacl, void *descriptor)"),
    getAce: security.func("int GetAce(void *acl, uint32_t index, void *entry)"),
    sidString: security.func("int ConvertSidToStringSidW(void *sid, void *text)"),
    descriptor: security.func("int ConvertStringSecurityDescriptorToSecurityDescriptorW(str16 text, uint32_t revision, void *descriptor, void *size)"),
    decode: ffi.decode
  };
}
var windows;
function windowsApi() {
  return windows ??= loadWindowsApi();
}
var api = windowsApi;
function creationTime(handle) {
  const created = Buffer.alloc(8);
  if (!api().processTimes(handle, created, Buffer.alloc(8), Buffer.alloc(8), Buffer.alloc(8)))
    return void 0;
  return created.readBigUInt64LE().toString();
}
function windowsProcessStart(pid) {
  if (!Number.isSafeInteger(pid) || pid <= 0 || pid > 2147483647)
    return void 0;
  const os = api();
  const handle = os.openProcess(4096, 0, pid);
  if (!handle)
    return void 0;
  try {
    return creationTime(handle);
  } finally {
    os.close(handle);
  }
}
function sidString(pointer) {
  const text = Buffer.alloc(8);
  const os = api();
  if (!pointer || !os.sidString(pointer, text))
    throw new Error("Cannot read Windows security identifier");
  try {
    return os.decode.string16(text.readBigUInt64LE());
  } finally {
    os.free(text.readBigUInt64LE());
  }
}
var currentUserSid;
function userSid() {
  if (currentUserSid)
    return currentUserSid;
  const os = api(), token = Buffer.alloc(8), user = Buffer.alloc(256);
  if (!os.openProcessToken(os.self(), 8, token))
    throw new Error("Cannot read Windows process token");
  try {
    if (!os.tokenInformation(token.readBigUInt64LE(), 1, user, user.length, Buffer.alloc(4))) {
      throw new Error("Cannot read Windows process user");
    }
    return currentUserSid = sidString(user.readBigUInt64LE());
  } finally {
    os.close(token.readBigUInt64LE());
  }
}
function isPrivateRuntimePath(path, stat) {
  if (stat.isSymbolicLink())
    return false;
  if (process.platform !== "win32")
    return stat.uid === process.getuid?.() && !(stat.mode & 63);
  const os = api(), user = userSid();
  const owner = Buffer.alloc(8), dacl = Buffer.alloc(8), descriptor = Buffer.alloc(8);
  const trusted = (sid) => sid === user || sid === "S-1-5-18" || sid === "S-1-5-32-544";
  if (os.fileSecurity(path, 1, 5, owner, null, dacl, null, descriptor))
    return false;
  try {
    const acl = dacl.readBigUInt64LE();
    if (!acl || !trusted(sidString(owner.readBigUInt64LE())))
      return false;
    const count = os.decode.uint16(acl + 4n);
    const entry = Buffer.alloc(8);
    for (let index = 0; index < count; index++) {
      if (!os.getAce(acl, index, entry))
        return false;
      const ace = entry.readBigUInt64LE(), type = os.decode.uint8(ace);
      if (type === 1)
        continue;
      if (type !== 0)
        return false;
      const sid = sidString(ace + 8n);
      if (sid === "S-1-3-0" && os.decode.uint8(ace + 1n) & 8)
        continue;
      if (!trusted(sid))
        return false;
    }
    return true;
  } finally {
    os.free(descriptor.readBigUInt64LE());
  }
}
function connectRuntimeSocket(path) {
  if (process.platform !== "win32" || !path.startsWith(String.raw`\\.\pipe` + "\\pi-better-"))
    return (0, import_node_net.connect)(path);
  const os = api();
  try {
    const handle = os.openPipe(path, 3221356544, 3, null, 3, 1074855936, null);
    if (!handle || BigInt.asIntN(64, handle) === -1n) {
      const code = os.lastError();
      const socketCode = code === 2 ? "ENOENT" : code === 231 ? "ECONNREFUSED" : code === 5 ? "EACCES" : "EIO";
      throw Object.assign(new Error(`Windows managed connection failed (Win32 ${code})`), { code: socketCode });
    }
    let owned = true;
    try {
      const owner = Buffer.alloc(8), descriptor = Buffer.alloc(8);
      if (os.handleSecurity(handle, 6, 1, owner, null, null, null, descriptor)) {
        throw new Error("Cannot verify the Windows pipe owner");
      }
      try {
        if (sidString(owner.readBigUInt64LE()) !== userSid())
          throw new Error("Windows pipe belongs to a different user");
      } finally {
        os.free(descriptor.readBigUInt64LE());
      }
      const fd = os.fileDescriptor(handle);
      if (fd < 0)
        throw new Error("Cannot adopt Windows pipe handle");
      owned = false;
      let socket;
      try {
        socket = new import_node_net.Socket({ fd, readable: true, writable: true });
      } catch (error) {
        (0, import_node_fs.closeSync)(fd);
        throw error;
      }
      process.nextTick(() => {
        if (!socket.destroyed)
          socket.emit("connect");
      });
      return socket;
    } finally {
      if (owned)
        os.close(handle);
    }
  } catch (error) {
    const socket = new import_node_net.Socket();
    socket.destroy(error);
    return socket;
  }
}

// catalog-host-admission.ts
var import_node_crypto3 = require("node:crypto");
var import_node_fs3 = require("node:fs");
var import_node_path3 = require("node:path");

// process-identity.mjs
var import_node_child_process = require("node:child_process");
var import_node_fs2 = require("node:fs");
function processStartToken(pid) {
  if (process.platform === "win32") return windowsProcessStart(pid);
  if (process.platform === "linux") {
    try {
      const stat = (0, import_node_fs2.readFileSync)(`/proc/${pid}/stat`, "utf-8");
      const close = stat.lastIndexOf(") ");
      if (close >= 0) {
        const starttime = stat.slice(close + 2).split(" ")[19];
        if (starttime && /^\d+$/.test(starttime)) return starttime;
      }
    } catch (error) {
      if (error.code !== "ENOENT" && error.code !== "EACCES") return void 0;
    }
  }
  try {
    const out = (0, import_node_child_process.execFileSync)("ps", ["-o", "lstart=", "-p", String(pid)], {
      encoding: "utf-8",
      timeout: 1e3,
      env: { ...process.env, LC_ALL: "C" },
      stdio: ["ignore", "pipe", "ignore"]
    }).trim().replace(/\s+/g, " ");
    return out === "" ? void 0 : out;
  } catch {
    return void 0;
  }
}

// shared-work-client.mjs
var import_node_crypto = require("node:crypto");
var import_node_net2 = require("node:net");
var import_node_path2 = require("node:path");
var import_node_os = require("node:os");
var import_node_perf_hooks = require("node:perf_hooks");
var import_promises = require("node:timers/promises");
function socketPathFor(serverDir, platform = process.platform) {
  if (platform === "win32") {
    const hash2 = (0, import_node_crypto.createHash)("sha256").update((0, import_node_os.userInfo)().homedir.toLowerCase()).update("\0").update((0, import_node_path2.resolve)(serverDir).toLowerCase()).digest("hex");
    return `\\\\.\\pipe\\pi-better-server-${hash2}`;
  }
  const path = import_node_path2.posix.join(serverDir, "pi-server.sock");
  if (Buffer.byteLength(path) > 103) throw new Error(`Socket path is too long for a unix socket (${Buffer.byteLength(path)} > 103 bytes): ${path}. Set PI_SERVER_DIR to a shorter directory.`);
  return path;
}
function unknownLaunchReceipt(cause) {
  return Object.assign(new Error(`Launch receipt unavailable: ${cause.message}`, { cause }), { code: "LAUNCH_OUTCOME_UNKNOWN" });
}
var WorkClient = class {
  lastSubscriptionTrace;
  lastSnapshotTrace;
  socket;
  snapshot;
  pending = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Set();
  catalogListeners = /* @__PURE__ */ new Set();
  sequence = 0;
  scope;
  buffer = "";
  closed = false;
  recoveryTimer;
  recoveryActive = false;
  recoveryAgain = false;
  recoveryDelay = 100;
  scopeGeneration = 0;
  requestedGeneration = 0;
  pendingSubscriptions = /* @__PURE__ */ new Set();
  initialSubscription;
  snapshotGeneration = 0;
  constructor(socketPath, agentDir, requiredCapabilities = []) {
    const openSocket = process.platform === "win32" ? connectRuntimeSocket : import_node_net2.connect;
    this.socket = typeof socketPath === "string" ? openSocket(socketPath) : socketPath;
    this.socket.setEncoding("utf8");
    this.socket.on("data", (chunk) => {
      this.buffer += chunk;
      if (Buffer.byteLength(this.buffer) > 4 * 1024 * 1024) return this.fail(new Error("runtime-unhealthy: oversized stream frame"));
      while (this.buffer.includes("\n")) {
        const index = this.buffer.indexOf("\n"), line = this.buffer.slice(0, index);
        this.buffer = this.buffer.slice(index + 1);
        try {
          const message = JSON.parse(line);
          if (message.type === "event") {
            if (message.event.type === "runtime_catalog_snapshot") {
              for (const listener of this.catalogListeners) listener(message.event.snapshot);
              continue;
            }
            if (message.event.type === "resync_required") {
              this.degrade(message.event.reason);
              this.scheduleRecovery();
            } else if (message.event.type === "runtime_snapshot") {
              const generation = message.event.subscriptionGeneration ?? this.snapshotGeneration;
              this.accept(message.event.snapshot, message.event.previousSeq, generation);
            }
          } else {
            const request = this.pending.get(message.id);
            if (!request) continue;
            this.pending.delete(message.id);
            clearTimeout(request.timer);
            if (message.success) request.resolve(message.data);
            else request.reject(new Error(message.error));
          }
        } catch (error) {
          this.fail(error);
        }
      }
    });
    this.socket.on("error", (error) => this.fail(["ECONNRESET", "EPIPE"].includes(error.code) ? Object.assign(new Error(`runtime-unavailable: disconnected (${error.code}); resync required`, { cause: error }), { code: error.code }) : error));
    this.socket.on("close", () => this.fail(new Error("runtime-unavailable: disconnected; resync required")));
    this.ready = this.request("hello", { protocolVersion: 1, runtimeRoot: agentDir, requiredCapabilities: ["runtime-state-v1", "runtime-subscriptions-v1", ...requiredCapabilities] }).then(async (hello) => {
      if (typeof socketPath === "string" && hello.capabilities?.includes("runtime-client-retention-v1")) await this.request("runtime_register_client", { clientId: `work-${process.pid}` });
      return hello;
    });
  }
  request(type, params = {}, { trackLaunchOutcome = false } = {}) {
    if (this.closed) return Promise.reject(new Error("runtime-unavailable: disconnected; resync required"));
    if (this.pending.size >= 32) return Promise.reject(new Error("runtime-unhealthy: too many in-flight queries"));
    const snapshotRead = type === "runtime_get_snapshot";
    const tracePrefix = snapshotRead ? "snap" : type === "runtime_subscribe" ? "sub" : void 0;
    const trace = tracePrefix ? { id: `${tracePrefix}-${(0, import_node_crypto.randomUUID)()}`, sentAt: Date.now() } : void 0;
    if (snapshotRead) this.lastSnapshotTrace = trace;
    else if (trace) this.lastSubscriptionTrace = trace;
    const id = trace?.id ?? `work-${++this.sequence}`;
    return new Promise((resolve4, reject) => {
      const subagentLaunch = type === "runtime_launch_subagent";
      const rejectPending = subagentLaunch || trackLaunchOutcome ? (error) => reject(unknownLaunchReceipt(error)) : reject;
      const timer = setTimeout(() => {
        this.pending.delete(id);
        if (trace) trace.timedOutAt = Date.now();
        const error = new Error(`runtime-unhealthy: ${type} timed out${trace ? ` (${trace.id})` : ""}`);
        rejectPending(snapshotRead ? Object.assign(error, { snapshotTrace: trace }) : error);
        if (type === "runtime_subscribe" && params.subscriptionGeneration > this.scopeGeneration && (this.scopeGeneration > 0 || params === this.initialSubscription && !this.recoveryActive)) {
          this.scheduleRecovery();
          this.degrade("runtime-unhealthy: subscription receipt timed out, resync required");
        }
      }, subagentLaunch ? 12e4 : 5e3);
      this.pending.set(id, { resolve: (value) => {
        if (trace) trace.receivedAt = Date.now();
        try {
          if (type === "runtime_subscribe" && Number.isSafeInteger(params.subscriptionGeneration)) {
            if (!this.closed && params.subscriptionGeneration > this.scopeGeneration) {
              this.scopeGeneration = params.subscriptionGeneration;
              this.scope = params.scope;
              this.initialSubscription = void 0;
              clearTimeout(this.recoveryTimer);
              this.recoveryTimer = void 0;
              this.recoveryAgain = false;
              this.recoveryDelay = 100;
            }
            this.accept(value, void 0, params.subscriptionGeneration);
          }
          resolve4(value);
        } catch (error) {
          reject(error);
        }
      }, reject: (error) => {
        if (trace) trace.receivedAt = Date.now();
        reject(snapshotRead ? Object.assign(error, { snapshotTrace: trace }) : error);
      }, rejectPending, timer });
      this.socket.write(JSON.stringify({ id, type, ...params }) + "\n");
    });
  }
  onChange(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  unref() {
    this.socket.unref?.();
  }
  onCatalog(listener) {
    this.catalogListeners.add(listener);
    return () => this.catalogListeners.delete(listener);
  }
  notify() {
    for (const listener of this.listeners) listener(this.snapshot);
  }
  degrade(reason) {
    this.snapshot = { ...this.snapshot, status: "degraded", reason, rows: this.snapshot?.rows ?? [] };
    this.notify();
  }
  accept(snapshot, previousSeq, generation = this.scopeGeneration) {
    if (this.closed || generation !== this.scopeGeneration) return;
    const sameSubscription = this.snapshotGeneration === generation;
    if (sameSubscription && this.snapshot?.instanceId === snapshot.instanceId && snapshot.seq < this.snapshot.seq) return;
    if (this.snapshot?.instanceId && this.snapshot.instanceId !== snapshot.instanceId) {
      this.degrade("instance-changed: resync required");
      snapshot = { ...snapshot, resyncRequired: true, resyncReason: "instance-changed" };
    } else if (sameSubscription && this.snapshot?.seq !== void 0 && Number.isSafeInteger(previousSeq) && previousSeq > this.snapshot.seq) {
      this.degrade("sequence-gap: replacing with a full authoritative snapshot");
      snapshot = { ...snapshot, resyncRequired: true, resyncReason: "sequence-gap" };
    }
    this.snapshotGeneration = generation;
    this.snapshot = Object.freeze(snapshot);
    this.notify();
  }
  scheduleRecovery(delay2 = 0) {
    if (this.closed) return;
    if (this.recoveryActive) {
      this.recoveryAgain = true;
      return;
    }
    if (this.recoveryTimer) return;
    this.recoveryTimer = setTimeout(() => {
      this.recoveryTimer = void 0;
      void this.recover();
    }, delay2);
    this.recoveryTimer.unref?.();
  }
  async recover() {
    this.recoveryActive = true;
    while (this.pendingSubscriptions.size) await Promise.allSettled(this.pendingSubscriptions);
    const generation = this.scopeGeneration;
    let retry = false;
    try {
      await this.resync();
      this.recoveryDelay = 100;
    } catch (error) {
      if (!this.closed && generation === this.scopeGeneration) {
        this.degrade(String(error));
        retry = /runtime-(?:timeout|overloaded|unhealthy)/.test(String(error));
      }
    } finally {
      this.recoveryActive = false;
      const again = this.recoveryAgain;
      this.recoveryAgain = false;
      if (!this.closed && (again || retry && generation === this.scopeGeneration)) {
        this.scheduleRecovery(again ? 0 : this.recoveryDelay);
        this.recoveryDelay = Math.min(1e3, this.recoveryDelay * 2);
      }
    }
  }
  async subscribe(scope) {
    await this.ready;
    const params = { scope, subscriptionGeneration: ++this.requestedGeneration };
    if (!this.scopeGeneration) this.initialSubscription = params;
    const request = this.request("runtime_subscribe", params);
    this.pendingSubscriptions.add(request);
    try {
      return await request;
    } finally {
      this.pendingSubscriptions.delete(request);
    }
  }
  async resync() {
    while (this.pendingSubscriptions.size) await Promise.allSettled(this.pendingSubscriptions);
    if (this.initialSubscription) return this.request("runtime_subscribe", this.initialSubscription);
    const generation = this.scopeGeneration;
    return this.request("runtime_subscribe", {
      scope: this.scope,
      subscriptionGeneration: generation,
      sinceSeq: this.snapshotGeneration === generation ? this.snapshot?.seq : void 0,
      instanceId: this.snapshot?.instanceId
    });
  }
  async get(scope) {
    await this.ready;
    const until = import_node_perf_hooks.performance.now() + 3500;
    for (let attempt = 0; ; attempt++) {
      const value = await this.request("runtime_get_snapshot", { scope });
      if (!scope?.id || value.status !== "rebuilding" || value.rows.length || import_node_perf_hooks.performance.now() >= until) return value;
      await new Promise((resolve4) => setTimeout(resolve4, Math.min(250, 50 * 2 ** attempt, until - import_node_perf_hooks.performance.now())));
    }
  }
  fail(error) {
    if (this.closed) return;
    this.closed = true;
    this.scopeGeneration++;
    clearTimeout(this.recoveryTimer);
    this.recoveryTimer = void 0;
    for (const request of this.pending.values()) {
      clearTimeout(request.timer);
      request.rejectPending(error);
    }
    this.pending.clear();
    this.socket.destroy();
    this.degrade(String(error));
    for (const listener of this.catalogListeners) listener({ status: "revoked" });
  }
  close() {
    this.fail(new Error("runtime-unavailable: client closed"));
    this.listeners.clear();
    this.catalogListeners.clear();
  }
};
var recoveryKey = /* @__PURE__ */ Symbol.for("pi-better-runtime.connection-recovery.v2");
var recoveries = globalThis[recoveryKey] ??= /* @__PURE__ */ new Map();
var connectionDemands = globalThis[/* @__PURE__ */ Symbol.for("pi-better-runtime.connection-demand.v2")] ??= /* @__PURE__ */ new Map();
async function connectWorkClient(socketPath, agentDir, capabilities = [], options = {}) {
  const timeoutMs = options.timeoutMs ?? 6e4;
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) throw new Error("Invalid connection timeout");
  const deadline = import_node_perf_hooks.performance.now() + timeoutMs;
  const started = import_node_perf_hooks.performance.now();
  let backoff = 100, recovered = false, lastError, recoveryError, ownedRecovery;
  const remaining = () => Math.max(1, deadline - import_node_perf_hooks.performance.now());
  const key2 = JSON.stringify([agentDir, socketPath]);
  connectionDemands.set(key2, (connectionDemands.get(key2) ?? 0) + 1);
  try {
    while (import_node_perf_hooks.performance.now() < deadline) {
      options.signal?.throwIfAborted();
      const client = new WorkClient(socketPath, agentDir, capabilities);
      const abort = () => client.close();
      options.signal?.addEventListener("abort", abort, { once: true });
      let deadlineExpired = false;
      const timer = setTimeout(() => {
        deadlineExpired = true;
        client.close();
      }, remaining());
      try {
        await client.ready;
        options.signal?.throwIfAborted();
        return client;
      } catch (error) {
        client.close();
        options.signal?.throwIfAborted();
        lastError = error;
        if (recoveryError) throw recoveryError;
        if (deadlineExpired) break;
        if (!["ENOENT", "ECONNREFUSED", "ECONNRESET", "EPIPE"].includes(error?.code) && !/runtime-unavailable: (?:disconnected|server closed)/.test(String(error))) throw error;
      } finally {
        clearTimeout(timer);
        options.signal?.removeEventListener("abort", abort);
      }
      if (!recovered && options.recover && import_node_perf_hooks.performance.now() - started >= 250 && import_node_perf_hooks.performance.now() < deadline) {
        recovered = true;
        let recovery = recoveries.get(key2);
        if (!recovery) {
          const controller = new AbortController();
          const budget = Math.ceil(remaining());
          const timer2 = setTimeout(() => {
            controller.abort(new Error("runtime-unavailable: reconnect deadline exceeded during recovery"));
          }, budget);
          const promise = waitForRecovery(Promise.resolve().then(() => options.recover({ timeoutMs: budget, signal: controller.signal })), controller.signal).finally(() => clearTimeout(timer2));
          recovery = { promise, controller, key: key2 };
          recoveries.set(key2, recovery);
          void recovery.promise.finally(() => {
            if (recoveries.get(key2) === recovery) recoveries.delete(key2);
          }).catch(() => {
          });
        }
        ownedRecovery = recovery;
        void recovery.promise.catch((error) => {
          recoveryError = error;
        });
      }
      if (import_node_perf_hooks.performance.now() >= deadline) break;
      await (0, import_promises.setTimeout)(Math.min(backoff, remaining()), void 0, { signal: options.signal });
      backoff = Math.min(1e3, backoff * 2);
    }
    options.signal?.throwIfAborted();
    if (recoveryError) throw recoveryError;
    throw new Error("runtime-unavailable: reconnect deadline exceeded; task state is unknown, retry after recovery", { cause: lastError });
  } finally {
    const remainingDemand = connectionDemands.get(key2) - 1;
    if (remainingDemand) connectionDemands.set(key2, remainingDemand);
    else {
      connectionDemands.delete(key2);
      const recovery = recoveries.get(key2) ?? ownedRecovery;
      if (recovery) {
        recoveries.delete(key2);
        recovery.controller.abort();
      }
    }
  }
}
function waitForRecovery(recovery, signal) {
  return new Promise((resolve4, reject) => {
    const finish = (callback, value) => {
      signal.removeEventListener("abort", abort);
      callback(value);
    };
    const abort = () => finish(reject, signal.reason);
    signal.addEventListener("abort", abort, { once: true });
    recovery.then((value) => finish(resolve4, value), (error) => finish(reject, error));
    if (signal.aborted) abort();
  });
}

// catalog-overlay.ts
var import_node_crypto2 = require("node:crypto");
function overlayDigest(value = {}) {
  const canonical = Object.fromEntries(Object.keys(value).sort().map((id) => [
    id,
    Object.fromEntries(Object.entries(value[id]).sort(([a], [b]) => a.localeCompare(b)))
  ]));
  return (0, import_node_crypto2.createHash)("sha256").update(JSON.stringify(canonical)).digest("hex");
}

// catalog-host-admission.ts
function hostScope(ctx, overlay) {
  return {
    cwd: (0, import_node_fs3.realpathSync)(ctx.cwd),
    sessionId: ctx.sessionManager?.getSessionId?.() ?? `local-${process.pid}`,
    branchId: ctx.sessionManager?.getLeafId?.() ?? "root",
    projectTrusted: typeof ctx.isProjectTrusted === "function" && ctx.isProjectTrusted(),
    overlayDigest: overlayDigest(overlay)
  };
}
function prepareCatalogHostGrant(agentDir, instanceId, ctx, overlay = {}, sessionFile = false) {
  const scope = hostScope(ctx, overlay);
  const root = (0, import_node_path3.join)((0, import_node_fs3.realpathSync)(agentDir), "catalog-host-admission");
  (0, import_node_fs3.mkdirSync)(root, { mode: 448, recursive: true });
  const stat = (0, import_node_fs3.lstatSync)(root);
  if (!stat.isDirectory() || !isPrivateRuntimePath(root, stat)) throw new Error("Unsafe catalog host admission directory");
  const id = (0, import_node_crypto3.randomUUID)(), secret = (0, import_node_crypto3.randomBytes)(32).toString("hex"), generation = (0, import_node_crypto3.randomUUID)();
  const path = (0, import_node_path3.join)(root, `${id}.json`), staging = (0, import_node_path3.join)(root, `.${id}`);
  const authority = { id, secret, generation, cwd: scope.cwd, sessionId: scope.sessionId, branchId: scope.branchId };
  const pidStartTime = processStartToken(process.pid);
  if (!pidStartTime) throw new Error("catalog-host-identity-unavailable");
  try {
    (0, import_node_fs3.writeFileSync)(staging, JSON.stringify({
      version: 1,
      id,
      generation,
      serverInstance: instanceId,
      pid: process.pid,
      pidStartTime,
      secretHash: hash(secret),
      ...scope,
      supervisorSessionFile: sessionFile ? ctx.sessionManager?.getSessionFile?.() : void 0
    }), { mode: 384, flag: "wx" });
    (0, import_node_fs3.renameSync)(staging, path);
  } finally {
    (0, import_node_fs3.rmSync)(staging, { force: true });
  }
  return { path, authority };
}
function createCatalogHostAdapter() {
  let current;
  let live;
  let timer;
  let epoch = 0;
  let pendingConnection;
  let refreshPending = false;
  let admitting = Promise.resolve(void 0);
  function noteCatalogHostContext2(ctx, overlay) {
    current = { ctx, overlay };
  }
  function closeCatalogHost2() {
    epoch++;
    pendingConnection?.abort();
    pendingConnection = void 0;
    clearInterval(timer);
    timer = void 0;
    if (live) {
      live.client.close();
      (0, import_node_fs3.rmSync)(live.path, { force: true });
      live = void 0;
    }
    current = void 0;
  }
  function catalogHostAuthority2(agentDir, cwd, socketPath) {
    admitting = admitting.catch(() => void 0).then(() => admit(agentDir, cwd, socketPath));
    return admitting;
  }
  async function admit(agentDir, cwd, socketPath) {
    const admittedEpoch = epoch;
    if (!current || (0, import_node_fs3.realpathSync)(current.ctx.cwd) !== (0, import_node_fs3.realpathSync)(cwd)) return void 0;
    const ctx = current.ctx;
    const overlay = current.overlay();
    const scope = hostScope(ctx, overlay);
    const key2 = JSON.stringify([agentDir, socketPath, scope]);
    if (live?.key === key2 && !live.client.closed) return live.authority;
    if (live) {
      live.client.close();
      (0, import_node_fs3.rmSync)(live.path, { force: true });
      live = void 0;
    }
    const controller = new AbortController();
    pendingConnection = controller;
    const client = await connectWorkClient(socketPath, agentDir, ["runtime-catalog-v1"], { signal: controller.signal }).finally(() => {
      if (pendingConnection === controller) pendingConnection = void 0;
    });
    let grant;
    try {
      const hello = await client.ready;
      if (epoch !== admittedEpoch || !current) throw new Error("catalog-host-revoked");
      grant = prepareCatalogHostGrant(agentDir, hello.instanceId, ctx, overlay);
      const { authority, path } = grant;
      await client.request("runtime_bind_catalog_host", { authority });
      if (epoch !== admittedEpoch || !current) throw new Error("catalog-host-revoked");
      live = { client, path, key: key2, authority };
      if (!timer) {
        timer = setInterval(() => {
          if (refreshPending) return;
          refreshPending = true;
          void catalogHostAuthority2(agentDir, current?.ctx.cwd ?? cwd, socketPath).catch(() => {
            if (epoch === admittedEpoch) closeCatalogHost2();
          }).finally(() => {
            refreshPending = false;
          });
        }, 500);
        timer.unref();
      }
      return authority;
    } catch (error) {
      client.close();
      if (grant) (0, import_node_fs3.rmSync)(grant.path, { force: true });
      throw error;
    }
  }
  return { noteCatalogHostContext: noteCatalogHostContext2, closeCatalogHost: closeCatalogHost2, catalogHostAuthority: catalogHostAuthority2 };
}
var { noteCatalogHostContext, closeCatalogHost, catalogHostAuthority } = createCatalogHostAdapter();
function hash(value) {
  return (0, import_node_crypto3.createHash)("sha256").update(value).digest("hex");
}

// supervisor-client.mjs
var supervisor_client_exports = {};
__export(supervisor_client_exports, {
  openSupervisorClient: () => openSupervisorClient,
  supervisorAssignment: () => supervisorAssignment
});
var import_pi_coding_agent = require("@earendil-works/pi-coding-agent");
var import_node_fs8 = require("node:fs");

// catalog-schema.ts
var import_yaml = require("yaml");

// thinking.ts
var THINKING_LEVELS = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
var VALID_THINKING_LEVELS = new Set(THINKING_LEVELS);

// supervisor-tool-policy.ts
var SUPERVISOR_STRUCTURED_TOOLS = ["supervisor_read_git", "supervisor_read_ci", "supervisor_read_mcp"];
var SUPERVISOR_READ_TOOLS = ["supervisor_read_session", "supervisor_read_file", ...SUPERVISOR_STRUCTURED_TOOLS];

// catalog-schema.ts
var PREFERENCE_KEYS = ["model", "effort", "tier"];
var DEFINITION_PREFERENCE_KEYS = [...PREFERENCE_KEYS, "skills"];
var EFFORT_LEVELS = THINKING_LEVELS;
var HOST_EXECUTION_CONTROL_KEYS = [
  "sandbox",
  "sandbox_mode",
  "sandboxMode",
  "tools",
  "tool",
  "toolPreset",
  "toolsPreset",
  "permissions",
  "permission",
  "mcp",
  "mcpServers",
  "extensions",
  "network",
  "filesystem",
  "cwd",
  "workspace",
  "allow_nested",
  "nested",
  "env",
  "environment"
];
var PARSER_LIMITS = {
  maxFileBytes: 512 * 1024,
  maxFrontmatterBytes: 128 * 1024,
  maxBodyBytes: 384 * 1024,
  maxAliasCount: 50,
  maxNodes: 2e3,
  maxDepth: 32,
  maxIdLength: 128,
  maxNameLength: 120,
  maxDescriptionLength: 2e3,
  maxStringLength: 64 * 1024
};
var DiagnosticCodes = {
  malformedFrontmatter: "malformed-frontmatter",
  parserLimit: "parser-limit",
  duplicateKey: "duplicate-key",
  invalidSchema: "invalid-schema",
  invalidKind: "invalid-kind",
  invalidId: "invalid-id",
  duplicateId: "duplicate-id",
  invalidField: "invalid-field",
  invalidInstructionMode: "invalid-instruction-mode",
  emptyReplacement: "empty-replacement",
  multipleBaseRoles: "multiple-base-roles",
  missingRole: "missing-role",
  unusableRole: "unusable-role",
  unknownAgent: "unknown-agent",
  unknownRole: "unknown-role",
  ambiguousSelector: "ambiguous-selector",
  missingSelector: "missing-selector",
  invalidShadow: "invalid-shadow",
  unsupportedExecutionRestriction: "unsupported-execution-restriction",
  projectCatalogSuppressed: "project-catalog-suppressed",
  symlinkIgnored: "symlink-ignored",
  credentialMaterial: "credential-material",
  cosmeticMetadata: "cosmetic-metadata",
  untrustedWrite: "untrusted-write",
  immutableScope: "immutable-scope",
  definitionExists: "definition-exists",
  pathEscape: "path-escape",
  notLaunchable: "not-launchable",
  kindDirectoryMismatch: "kind-directory-mismatch",
  bundledMissing: "bundled-missing",
  ioError: "io-error",
  unsafeConfigDir: "unsafe-config-dir"
};
var MULTI_ROLE_KEYS = /* @__PURE__ */ new Set(["roleIds", "baseRoles", "baseRole", "inherits", "roles"]);
var KNOWN_TOP_LEVEL = /* @__PURE__ */ new Set([
  "schema",
  "kind",
  "id",
  "name",
  "description",
  "defaults",
  "roleId",
  "instructions",
  "overrides",
  "provenance",
  "executionRestrictions",
  "toolAllowlist",
  "metadata",
  "extensions",
  "preservedExecutionControls",
  ...HOST_EXECUTION_CONTROL_KEYS,
  ...MULTI_ROLE_KEYS
]);
var EXECUTION_KEY_SET = new Set(HOST_EXECUTION_CONTROL_KEYS);
function hasBlockingDiagnostic(diagnostics) {
  return diagnostics.some((diagnostic) => diagnostic.blocking);
}
var ROLE_ID_PREFIX = "role.";
function shortRoleName(id) {
  return id.startsWith(ROLE_ID_PREFIX) ? id.slice(ROLE_ID_PREFIX.length) : id;
}

// catalog-store.ts
var import_node_os2 = require("node:os");
var import_node_path4 = require("node:path");

// catalog-preferences.ts
var import_proper_lockfile = __toESM(require("proper-lockfile"), 1);

// catalog-store.ts
var FrozenMap = class _FrozenMap extends Map {
  static fill(entries) {
    const map = new _FrozenMap();
    for (const [key2, value] of entries) Map.prototype.set.call(map, key2, value);
    return map;
  }
  set() {
    throw new TypeError("Catalog snapshot is immutable.");
  }
  delete() {
    throw new TypeError("Catalog snapshot is immutable.");
  }
  clear() {
    throw new TypeError("Catalog snapshot is immutable.");
  }
};
function catalogSnapshotFromWire(wire) {
  return deepFreeze({ ...wire, roles: FrozenMap.fill(wire.roles), agents: FrozenMap.fill(wire.agents) });
}
function defaultUserRoot(env = process.env, home = (0, import_node_os2.homedir)()) {
  const configured = env.PI_CODING_AGENT_DIR?.trim();
  return configured ? configured : (0, import_node_path4.join)(home, ".pi", "agent");
}
function deepFreeze(value) {
  if (!value || typeof value !== "object") return value;
  if (value instanceof Map) {
    for (const child of value.values()) deepFreeze(child);
    Object.freeze(value);
    return value;
  }
  if (Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  Object.freeze(value);
  return value;
}

// agent-session-settings.ts
var AGENT_SESSION_SETTINGS_ENTRY = "pi-better-subagents-agent-settings";
function validId(id) {
  return typeof id === "string" && /^(role|agent)\.[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(id);
}
function valid(id, key2, value) {
  return validId(id) && (key2 === "model" || key2 === "effort") && (value === null || typeof value === "string" && (key2 === "model" ? /^[a-z0-9][a-z0-9._-]*\/[A-Za-z0-9][A-Za-z0-9._+-]*$/.test(value) : EFFORT_LEVELS.includes(value)));
}
function createAgentSessionSettings(pi) {
  let overrides = Object.freeze({});
  const apply = (id, key2, value) => {
    overrides = Object.freeze({ ...overrides, [id]: Object.freeze({ ...overrides[id], [key2]: value }) });
  };
  const reset = (id) => {
    const next = { ...overrides };
    delete next[id];
    overrides = Object.freeze(next);
  };
  return {
    snapshot: () => overrides,
    clear() {
      overrides = Object.freeze({});
    },
    restore(ctx) {
      overrides = Object.freeze({});
      const branch = ctx.sessionManager?.getBranch?.();
      if (!Array.isArray(branch)) return;
      for (const entry of branch) {
        if (!entry || entry.type !== "custom" || entry.customType !== AGENT_SESSION_SETTINGS_ENTRY) continue;
        const data = entry.data;
        if (data?.version !== 1) continue;
        if (data.kind === "reset") {
          if (validId(data.id)) reset(data.id);
        } else if (valid(data.id, data.key, data.value)) {
          apply(data.id, data.key, data.value);
        }
      }
    },
    change(id, key2, value) {
      if (!valid(id, key2, value)) throw new Error("Choose a catalog id and a valid model or effort. Nothing changed.");
      pi.appendEntry(AGENT_SESSION_SETTINGS_ENTRY, { version: 1, id, key: key2, value });
      apply(id, key2, value);
    },
    reset(id) {
      if (!validId(id)) throw new Error("Choose a valid catalog id. Nothing changed.");
      pi.appendEntry(AGENT_SESSION_SETTINGS_ENTRY, { version: 1, kind: "reset", id });
      reset(id);
    }
  };
}
function sessionPreferences(definition, settings = {}, saved = {}) {
  const own = { ...definition.kind === "role" ? definition.defaults : definition.overrides };
  const patch = { ...saved[definition.id], ...settings[definition.id] };
  for (const key2 of ["model", "effort"]) {
    if (!patch || !Object.hasOwn(patch, key2)) continue;
    if (patch[key2] === null) delete own[key2];
    else if (patch[key2] !== void 0) Object.assign(own, { [key2]: patch[key2] });
  }
  return own;
}

// shared-catalog.ts
var import_node_fs5 = require("node:fs");
var import_node_path6 = require("node:path");

// shared-runtime-profile.ts
var import_node_fs4 = require("node:fs");
var import_node_path5 = require("node:path");

// shared-runtime-mode.ts
var EXECUTION_MODES = ["auto", "managed", "direct"];
var EXECUTION_OVERRIDES = ["inherit", ...EXECUTION_MODES];

// shared-runtime-profile.ts
var key = /* @__PURE__ */ Symbol.for("pi-better-harness.foreground-profile.v1");
var profiles = globalThis[key] ??= /* @__PURE__ */ new Map();
var readJson = (path) => JSON.parse((0, import_node_fs4.readFileSync)(path, "utf8"));
function canonicalRoot(agentDir) {
  try {
    return (0, import_node_fs4.realpathSync)(agentDir);
  } catch {
    return (0, import_node_path5.resolve)(agentDir);
  }
}
function observedProfile(agentDir) {
  return profiles.get(canonicalRoot(agentDir));
}
function managedUnavailable(managed) {
  const reason = managed.status === "unavailable" ? managed.failure.message : managed.status === "pending" ? "Runtime startup is pending. Try again after initialization." : "Managed execution was not requested at startup. Select Managed or Auto and start a new Pi process.";
  return new Error(`Managed capability unavailable. ${reason}`);
}
async function waitForProfile(profile, signal) {
  signal?.throwIfAborted();
  const pending = profile.start();
  if (!signal) return pending;
  return new Promise((resolve4, reject) => {
    const abort = () => reject(signal.reason);
    signal.addEventListener("abort", abort, { once: true });
    void pending.then(resolve4, reject).finally(() => signal.removeEventListener("abort", abort));
  });
}
var successorKey = /* @__PURE__ */ Symbol.for("pi-better-harness.verified-successors.v1");
var successors = globalThis[successorKey] ??= /* @__PURE__ */ new WeakMap();
function verifyRuntimeOwner(expected, serverDir, instanceId, buildId) {
  if (!expected) return;
  const previous = successors.get(expected) ?? expected.instanceId;
  if (expected.serverDir === serverDir && previous === instanceId) return;
  if (expected.serverDir === serverDir && typeof instanceId === "string" && buildId) {
    try {
      const journal = readJson((0, import_node_path5.join)(serverDir, "activation.json"));
      const candidate = ["adopted", "ready"].includes(journal.phase) && journal.candidateOwner?.token === instanceId && journal.desiredBuild?.contentId === buildId && journal.runtime?.build?.contentId === buildId;
      const serving = ["staged", "prepared"].includes(journal.phase) && journal.previousOwner?.token === instanceId && journal.previousBuild?.contentId === buildId;
      if (journal.version === 1 && journal.agentDir === expected.agentDir && journal.serverDir === serverDir && (candidate || serving)) {
        let token = previous;
        const seen = /* @__PURE__ */ new Set();
        while (token !== journal.previousOwner?.token && /^[0-9a-f-]{36}$/i.test(token) && !seen.has(token)) {
          seen.add(token);
          const receipt = readJson((0, import_node_path5.join)(serverDir, "owner-handoffs", token));
          if (receipt.agentDir !== expected.agentDir || receipt.serverDir !== serverDir || receipt.previous !== token) break;
          token = receipt.successor;
        }
        if (token === journal.previousOwner?.token && typeof token === "string") {
          successors.set(expected, instanceId);
          return;
        }
      }
    } catch {
    }
  }
  throw Object.assign(new Error("Managed runtime owner changed without a verified handoff to this connection."), { code: "RUNTIME_OWNER_CHANGED" });
}

// shared-catalog.ts
var ManagedRuntimeUnavailable = class extends Error {
  phase;
  constructor(phase, cause) {
    super(cause.message, { cause });
    this.phase = phase;
  }
};
function classifyRuntimeConnectionError(error, phase) {
  if (error instanceof Error && (["ENOENT", "ECONNREFUSED", "ECONNRESET", "EPIPE", "ETIMEDOUT"].includes(error.code ?? "") || error.message === "runtime-unavailable: disconnected; resync required" || error.message === "runtime-unavailable: reconnect deadline exceeded; task state is unknown, retry after recovery" || error.message === "capability-mismatch: required runtime capability is unavailable" || error.message === "runtime-unhealthy: hello timed out")) throw new ManagedRuntimeUnavailable(phase, error);
  throw error;
}
async function openSharedCatalog(cwd, userRoot = defaultUserRoot(), sessionId = "catalog", projectAccess, signal, hostAuthority = catalogHostAuthority, observeOnly = false) {
  signal?.throwIfAborted();
  const agentDir = (0, import_node_fs5.realpathSync)(userRoot);
  const profile = observeOnly ? void 0 : observedProfile(agentDir);
  if (profile?.restartRequired("subagents")) throw profile.componentUnavailable("subagents");
  const managed = profile && (await waitForProfile(profile, signal)).managed;
  if (managed && managed.status !== "available") throw managedUnavailable(managed);
  let registration;
  try {
    registration = JSON.parse((0, import_node_fs5.readFileSync)((0, import_node_path6.join)(agentDir, "server-registration-v1.json"), "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    throw new Error("Shared catalog unavailable. Use Runtime Doctor to inspect this host.");
  }
  if (registration.version !== 1 || registration.agentDir !== agentDir) throw new Error("Invalid canonical runtime registration");
  const client = await connectCatalogClient(agentDir, registration.serverDir, void 0, signal).catch((error) => classifyRuntimeConnectionError(error, "catalog-connection"));
  const register = async (setupSignal) => {
    const authority = await hostAuthority(agentDir, cwd, socketPathFor(registration.serverDir));
    setupSignal?.throwIfAborted();
    await client.request("runtime_register_catalog", { cwd, sessionId: authority?.sessionId ?? sessionId, authority, projectAccess: projectAccess === false ? "deny" : void 0 });
  };
  try {
    const hello = await client.ready;
    verifyRuntimeOwner(managed?.owner, registration.serverDir, hello.instanceId, hello.build?.contentId);
    await waitForCatalogSetup(register(signal), signal);
  } catch (error) {
    client.close();
    throw error;
  }
  return {
    async get(overlay) {
      await register();
      const wire = await client.request("runtime_get_catalog", { overlay });
      return catalogSnapshotFromWire(wire);
    },
    async decision(action, scope, token, answer) {
      await register();
      return client.request("runtime_supervisor_review", { action, scope, token, answer });
    },
    async sharedReadDiagnosis(verifiedIncident) {
      await register();
      return client.request("runtime_supervisor_review", { action: "read-health", verifiedIncident });
    },
    async review(scenario, action, token, scopeRevision) {
      await register();
      return client.request("runtime_supervisor_review", { scenario, action, token, scopeRevision });
    },
    async edit(edit) {
      await register();
      return client.request("runtime_edit_catalog", edit);
    },
    async scopedAgents(scope) {
      await register();
      return client.request("runtime_get_catalog_scope", { scope });
    },
    async subscribe(changed) {
      await register();
      client.onCatalog((wire) => {
        if (wire.status !== "revoked") {
          changed(catalogSnapshotFromWire(wire));
          return;
        }
        changed(void 0);
        if (!client.closed) void register().then(() => client.request("runtime_subscribe_catalog")).then((next) => changed(catalogSnapshotFromWire(next)), () => changed(void 0));
      });
      return catalogSnapshotFromWire(await client.request("runtime_subscribe_catalog"));
    },
    close: () => client.close()
  };
}
async function connectCatalogClient(agentDir, serverDir, recover, signal) {
  return connectWorkClient(socketPathFor(serverDir), agentDir, ["runtime-catalog-v1"], {
    signal,
    timeoutMs: 2500,
    ...recover && { recover: ({ timeoutMs, signal: signal2 }) => recover(agentDir, serverDir, timeoutMs, signal2) }
  });
}
function waitForCatalogSetup(pending, signal) {
  if (!signal) return pending;
  return new Promise((resolve4, reject) => {
    const abort = () => reject(signal.reason);
    signal.addEventListener("abort", abort, { once: true });
    void pending.then(resolve4, reject).finally(() => signal.removeEventListener("abort", abort));
    if (signal.aborted) {
      signal.removeEventListener("abort", abort);
      abort();
    }
  });
}

// catalog-resolver.ts
var CAPABILITIES = {
  grantedByCatalog: false,
  note: "Tool selection, extension loading, sandbox, workspace, and nested delegation stay on the existing spawn path. A role name or instruction does not grant or remove capabilities."
};
function resolveSelection(snapshot, selector) {
  if (selector.agentId && selector.roleId) {
    const diagnostic = blockedDiagnostic(
      DiagnosticCodes.ambiguousSelector,
      `Choose either agent ${selector.agentId} or role ${selector.roleId} for one run, or split the work into two runs. No launch was selected.`
    );
    return { status: "clarification-needed", launchable: false, diagnostics: [diagnostic] };
  }
  if (!selector.agentId && !selector.roleId) {
    return {
      status: "not-found",
      launchable: false,
      diagnostics: [blockedDiagnostic(DiagnosticCodes.missingSelector, "Pass an agent id or a role id. Catalog-free launches stay on the existing spawn path.")]
    };
  }
  if (selector.roleId) return resolveRole(snapshot, selector.roleId);
  return resolveAgent(snapshot, selector.agentId);
}
var catalogResolutionMetrics = { assemblies: 0, hits: 0 };
var resolutions = /* @__PURE__ */ new Map();
function resolveCached(snapshot, id, compute) {
  const entry = findEntry(snapshot, id);
  if (!entry) return compute();
  const roleId = entry.definition?.kind === "agent" ? entry.definition.roleId : void 0;
  const role = roleId ? findEntry(snapshot, roleId) : void 0;
  const key2 = JSON.stringify([
    { ...entry, unused: void 0 },
    role && { ...role, unused: void 0 },
    snapshot.savedSettings?.[id],
    roleId && snapshot.savedSettings?.[roleId],
    snapshot.sessionSettings?.[id],
    roleId && snapshot.sessionSettings?.[roleId]
  ]);
  const cached = resolutions.get(key2);
  if (cached) {
    catalogResolutionMetrics.hits++;
    const result2 = structuredClone(cached);
    result2.entry = entry;
    if (result2.effective) result2.effective.snapshotDigest = snapshot.digest;
    return result2;
  }
  catalogResolutionMetrics.assemblies++;
  const result = compute();
  if (new TextEncoder().encode(key2).byteLength <= 64 * 1024) resolutions.set(key2, structuredClone(result));
  if (resolutions.size > 512) resolutions.delete(resolutions.keys().next().value);
  return result;
}
function resolveRole(snapshot, roleId) {
  return resolveCached(snapshot, roleId, () => resolveRoleUncached(snapshot, roleId));
}
function resolveAgent(snapshot, agentId) {
  return resolveCached(snapshot, agentId, () => resolveAgentUncached(snapshot, agentId));
}
function resolveRoleUncached(snapshot, roleId) {
  const entry = findEntry(snapshot, roleId);
  if (!entry || entry.kind !== "role") {
    return {
      status: "not-found",
      launchable: false,
      diagnostics: [blockedDiagnostic(DiagnosticCodes.unknownRole, `Unknown role ${shortRoleName(roleId)}. ${validRolesSentence(snapshot)} It was not launched.`, roleId)]
    };
  }
  if (entry.duplicate || !entry.definition || entry.definition.kind !== "role") {
    return blockedEntry(snapshot, entry, entry.diagnostics);
  }
  const definition = entry.definition;
  const preferences = sessionPreferences(definition, snapshot.sessionSettings, snapshot.savedSettings);
  const launchable = entry.schemaLaunchable;
  const diagnostics = launchable ? [...entry.diagnostics] : [...entry.diagnostics, blockedDiagnostic(
    DiagnosticCodes.notLaunchable,
    `Role ${roleId} is listed but not launchable. Resolve the diagnostics on ${entry.path} before launching it.`,
    roleId,
    entry.path,
    entry.scope
  )];
  return {
    status: launchable ? "resolved" : "blocked",
    launchable,
    entry,
    diagnostics,
    effective: {
      kind: "role",
      id: definition.id,
      name: definition.name,
      description: definition.description,
      instructionMode: "role",
      instructions: definition.body,
      model: fieldFromRole(preferences.model),
      effort: fieldFromRole(preferences.effort),
      tier: fieldFromRole(preferences.tier),
      skills: fieldFromRole(preferences.skills),
      toolAllowlist: definition.toolAllowlist,
      launchable,
      diagnostics,
      source: originOf(entry),
      snapshotDigest: snapshot.digest,
      restrictions: definition.executionRestrictions,
      capabilities: CAPABILITIES
    }
  };
}
function resolveAgentUncached(snapshot, agentId) {
  const entry = findEntry(snapshot, agentId);
  if (!entry || entry.kind !== "agent") {
    return {
      status: "not-found",
      launchable: false,
      diagnostics: [blockedDiagnostic(DiagnosticCodes.unknownAgent, `Unknown agent ${agentId}. It was not launched as an anonymous role.`, agentId)]
    };
  }
  if (entry.duplicate || !entry.definition || entry.definition.kind !== "agent") {
    return blockedEntry(snapshot, entry, entry.diagnostics);
  }
  const agent = entry.definition;
  const roleEntry = findEntry(snapshot, agent.roleId);
  const diagnostics = [...entry.diagnostics];
  if (!roleEntry || roleEntry.kind !== "role" || !roleEntry.definition || roleEntry.definition.kind !== "role" || !roleEntry.structurallyValid) {
    diagnostics.push(blockedDiagnostic(
      roleEntry ? DiagnosticCodes.unusableRole : DiagnosticCodes.missingRole,
      roleEntry ? `Role ${agent.roleId} is present but not a usable base role. Agent ${agentId} stays listed and will not launch until that role is repaired.` : `Role ${agent.roleId} is not in the catalog. Agent ${agentId} stays listed and will not launch until the role is restored or roleId is repaired.`,
      agentId,
      entry.path,
      entry.scope
    ));
    return {
      status: "blocked",
      launchable: false,
      entry,
      diagnostics,
      effective: baseEffective(snapshot, entry, agent, diagnostics, void 0)
    };
  }
  const role = roleEntry.definition;
  if (!roleEntry.schemaLaunchable) {
    diagnostics.push(...roleEntry.diagnostics.filter((item) => item.blocking).map((item) => ({ ...item, id: agentId })));
    diagnostics.push(blockedDiagnostic(
      DiagnosticCodes.unusableRole,
      `Role ${role.id} blocks launch (${roleEntry.path}). Agent ${agentId} inherits nothing into a launch until that role is launchable. Inspection still shows the role's current defaults.`,
      agentId,
      entry.path,
      entry.scope
    ));
  }
  if (!entry.schemaLaunchable && !hasBlockingDiagnostic(diagnostics)) {
    diagnostics.push(blockedDiagnostic(DiagnosticCodes.notLaunchable, `Agent ${agentId} is not launchable.`, agentId, entry.path, entry.scope));
  }
  const launchable = entry.schemaLaunchable && roleEntry.schemaLaunchable && !hasBlockingDiagnostic(diagnostics);
  const effective = baseEffective(snapshot, entry, agent, diagnostics, {
    role,
    roleEntry,
    launchable
  });
  return {
    status: launchable ? "resolved" : "blocked",
    launchable,
    entry,
    diagnostics,
    effective
  };
}
function baseEffective(snapshot, entry, agent, diagnostics, inheritance) {
  const mode = agent.instructionMode;
  const overrides = sessionPreferences(agent, snapshot.sessionSettings, snapshot.savedSettings);
  const defaults = inheritance ? sessionPreferences(inheritance.role, snapshot.sessionSettings, snapshot.savedSettings) : {};
  const instructions = inheritance ? combineInstructions(inheritance.role.body, agent.body, mode) : agent.body;
  return {
    kind: "agent",
    id: agent.id,
    name: agent.name,
    description: agent.description,
    roleId: agent.roleId,
    instructionMode: mode,
    instructions,
    model: inheritance ? inheritField(overrides, defaults, "model") : absentField(),
    effort: inheritance ? inheritField(overrides, defaults, "effort") : absentField(),
    tier: inheritance ? inheritField(overrides, defaults, "tier") : absentField(),
    skills: inheritance ? inheritSkillPaths(overrides.skills, defaults.skills) : absentField(),
    toolAllowlist: inheritance?.role.toolAllowlist,
    launchable: inheritance?.launchable ?? false,
    diagnostics,
    source: originOf(entry),
    roleSource: inheritance ? originOf(inheritance.roleEntry) : void 0,
    snapshotDigest: snapshot.digest,
    restrictions: [
      ...agent.executionRestrictions,
      ...inheritance?.role.executionRestrictions ?? []
    ],
    capabilities: CAPABILITIES
  };
}
function combineInstructions(roleBody, agentBody, mode) {
  if (mode === "replace") return agentBody;
  if (roleBody.trim().length === 0) return agentBody;
  if (agentBody.trim().length === 0) return roleBody;
  return `${roleBody.replace(/\n$/, "")}

${agentBody.replace(/^\n/, "")}`;
}
function inheritField(overrides, defaults, key2) {
  if (Object.prototype.hasOwnProperty.call(overrides, key2) && overrides[key2] !== void 0) {
    return {
      value: overrides[key2] ?? null,
      source: "agent-override",
      explicit: true
    };
  }
  if (defaults[key2] !== void 0 && defaults[key2] !== null) {
    return {
      value: defaults[key2],
      source: "role-default",
      explicit: false
    };
  }
  return absentField();
}
function inheritSkillPaths(override, roleDefault) {
  if (override !== void 0) {
    return { value: override === null ? null : [...override], source: "agent-override", explicit: true };
  }
  if (roleDefault !== void 0 && roleDefault !== null) {
    return { value: [...roleDefault], source: "role-default", explicit: false };
  }
  return absentField();
}
function fieldFromRole(value) {
  if (value === void 0 || value === null) return absentField();
  return { value, source: "role-default", explicit: false };
}
function absentField() {
  return { value: null, source: "absent", explicit: false };
}
function validRoleNames(snapshot) {
  return [...snapshot.roles.keys()].map(shortRoleName).sort();
}
function validRolesSentence(snapshot) {
  const names = validRoleNames(snapshot);
  return names.length > 0 ? `Valid roles: ${names.join(", ")}.` : "No roles are defined.";
}
function findEntry(snapshot, id) {
  return snapshot.roles.get(id) ?? snapshot.agents.get(id) ?? snapshot.blocked.find((entry) => entry.id === id);
}
function originOf(entry) {
  if (entry.duplicate) return void 0;
  return { scope: entry.scope, path: entry.path, contentDigest: entry.contentDigest, id: entry.id };
}
function blockedEntry(snapshot, entry, diagnostics) {
  const withSummary = diagnostics.some((item) => item.code === DiagnosticCodes.duplicateId || item.code === DiagnosticCodes.invalidShadow) ? [...diagnostics] : [...diagnostics, blockedDiagnostic(
    entry.duplicate ? DiagnosticCodes.duplicateId : DiagnosticCodes.notLaunchable,
    entry.duplicate ? `Id ${entry.id} is duplicated in ${entry.scope} and was not selected.` : `Id ${entry.id} is not launchable.`,
    entry.id,
    entry.path,
    entry.scope
  )];
  return {
    status: "blocked",
    launchable: false,
    entry,
    diagnostics: withSummary,
    effective: entry.definition ? {
      kind: entry.kind,
      id: entry.id,
      name: entry.definition.name,
      description: entry.definition.description,
      roleId: entry.definition.kind === "agent" ? entry.definition.roleId : void 0,
      instructionMode: entry.definition.kind === "agent" ? entry.definition.instructionMode : "role",
      instructions: entry.definition.body,
      model: absentField(),
      effort: absentField(),
      tier: absentField(),
      skills: absentField(),
      launchable: false,
      diagnostics: withSummary,
      source: originOf(entry),
      snapshotDigest: snapshot.digest,
      restrictions: entry.definition.executionRestrictions,
      capabilities: CAPABILITIES
    } : void 0
  };
}
function blockedDiagnostic(code, message, id, path, scope) {
  return {
    severity: "error",
    code,
    message,
    id,
    path,
    scope,
    blocking: true,
    structural: false
  };
}

// operation-bridge-types.ts
var OPERATION_BRIDGE_VERSION = 1;
var OPERATIONS_ENABLED_ENV = "PI_BETTER_OPERATIONS_ENABLED";
var OPERATIONS_ENDPOINT_ENV = "PI_BETTER_OPERATIONS_ENDPOINT";
var OPERATIONS_TOKEN_ENV = "PI_BETTER_OPERATIONS_TOKEN";
var OPERATIONS_RUN_ID_ENV = "PI_BETTER_OPERATIONS_RUN_ID";
var OPERATIONS_CONVERSATION_ID_ENV = "PI_BETTER_OPERATIONS_CONVERSATION_ID";
var OPERATIONS_ATTEMPT_ID_ENV = "PI_BETTER_OPERATIONS_ATTEMPT_ID";
var OPERATIONS_WRITER_LEASE_ID_ENV = "PI_BETTER_OPERATIONS_WRITER_LEASE_ID";
var OPERATIONS_CHILD_ID_ENV = "PI_BETTER_OPERATIONS_CHILD_ID";
var OPERATIONS_DEADLINE_AT_ENV = "PI_BETTER_OPERATIONS_DEADLINE_AT";
var OPERATION_BRIDGE_ENV_KEYS = Object.freeze([
  OPERATIONS_ENABLED_ENV,
  OPERATIONS_ENDPOINT_ENV,
  OPERATIONS_TOKEN_ENV,
  OPERATIONS_RUN_ID_ENV,
  OPERATIONS_CONVERSATION_ID_ENV,
  OPERATIONS_ATTEMPT_ID_ENV,
  OPERATIONS_WRITER_LEASE_ID_ENV,
  OPERATIONS_CHILD_ID_ENV,
  OPERATIONS_DEADLINE_AT_ENV
]);
var BRIDGE_ENV_KEY_SET = new Set(OPERATION_BRIDGE_ENV_KEYS);
var OPERATION_BRIDGE_TOOL_NAMES = [
  "bg_task_spawn",
  "bg_task_watch",
  "bg_task_status",
  "bg_task_log",
  "wait_for_operations",
  "acknowledge_operation_result",
  "report_assignment_result"
];
var OPERATION_BRIDGE_METHODS = [
  "handshake",
  "ping",
  "checkpoint",
  "park_failed",
  "close",
  ...OPERATION_BRIDGE_TOOL_NAMES
];
var string = (extra = {}) => ({ type: "string", ...extra });
var object = (properties, required = [], extra = {}) => ({
  type: "object",
  additionalProperties: false,
  ...required.length ? { required } : {},
  properties,
  ...extra
});
var WAIT_FOR_OPERATIONS_SCHEMA = object({
  task_ids: {
    type: "array",
    minItems: 1,
    maxItems: 100,
    items: string({ minLength: 1, maxLength: 128 })
  },
  continuation_note: string({ minLength: 1, maxLength: 2e3 })
}, ["task_ids", "continuation_note"]);
var ACKNOWLEDGE_OPERATION_RESULT_SCHEMA = object({
  wait_id: string({ minLength: 1, maxLength: 128 }),
  generation: { type: "integer", minimum: 1 },
  terminal_revisions: {
    anyOf: [
      {
        type: "array",
        minItems: 1,
        maxItems: 100,
        items: object({
          task_id: string({ minLength: 1, maxLength: 128 }),
          operation_id: string({ minLength: 1, maxLength: 128 }),
          revision: { type: "integer", minimum: 1 }
        }, ["operation_id", "revision"])
      },
      {
        type: "object",
        additionalProperties: { type: "integer", minimum: 1 }
      }
    ]
  },
  disposition: { type: "string", enum: ["continue", "blocked", "assignment-complete"] },
  note: string({ maxLength: 4e3 })
}, ["wait_id", "generation", "terminal_revisions", "disposition", "note"]);
var CHECKPOINT_SCHEMA = object({
  wait_id: string({ minLength: 1, maxLength: 128 }),
  generation: { type: "integer", minimum: 1 },
  tool_call_id: string({ minLength: 1, maxLength: 256 }),
  attempt_id: string({ minLength: 1, maxLength: 256 }),
  writer_lease_id: string({ minLength: 1, maxLength: 256 }),
  evidence: object({
    version: { type: "integer", const: 1 },
    sessionId: string({ minLength: 1, maxLength: 256 }),
    sessionFile: string({ minLength: 1, maxLength: 4096 }),
    toolCallId: string({ minLength: 1, maxLength: 256 }),
    waitId: string({ minLength: 1, maxLength: 128 }),
    generation: { type: "integer", minimum: 1 },
    entryId: string({ minLength: 1, maxLength: 256 }),
    prefixBytes: { type: "integer", minimum: 1 },
    prefixSha256: string({ minLength: 64, maxLength: 64, pattern: "^[a-f0-9]{64}$" })
  }, ["version", "sessionId", "sessionFile", "toolCallId", "waitId", "generation", "entryId", "prefixBytes", "prefixSha256"])
}, ["wait_id", "generation", "tool_call_id", "evidence"]);
var PARK_FAILED_SCHEMA = object({
  wait_id: string({ minLength: 1, maxLength: 128 }),
  generation: { type: "integer", minimum: 1 },
  reason: string({ minLength: 1, maxLength: 2e3 })
}, ["wait_id", "generation", "reason"]);
var HANDSHAKE_SCHEMA = object({
  bridge_version: { type: "integer", const: OPERATION_BRIDGE_VERSION },
  client: object({
    name: string({ minLength: 1, maxLength: 128 }),
    version: string({ minLength: 1, maxLength: 128 })
  }, [], { additionalProperties: true })
}, ["bridge_version"]);

// session-store.ts
var import_node_async_hooks = require("node:async_hooks");
var import_node_fs6 = require("node:fs");
var import_node_os3 = require("node:os");
var import_node_path7 = require("node:path");
var DURABLE_ROOT_ENV = "PI_SUBAGENT_DURABLE_DIR";
var directStorage = new import_node_async_hooks.AsyncLocalStorage();
var sharedSubagentStorage = new import_node_async_hooks.AsyncLocalStorage();
var ARCHIVE_VERSION = 1;
var ARCHIVE_STATUS_VERSION = 1;
var NON_RESUMABLE_STATUSES = /* @__PURE__ */ new Set(["failed", "killed", "lost"]);
function isSafeRunId(id) {
  return typeof id === "string" && /^[A-Za-z0-9_-]+$/.test(id);
}
function durableSubagentRoot(env = process.env, home = (0, import_node_os3.homedir)()) {
  const direct = directStorage.getStore();
  if (direct) return (0, import_node_path7.join)(direct, "state");
  const shared = sharedSubagentStorage.getStore();
  if (shared) return (0, import_node_path7.join)(shared, "durable");
  const override = env[DURABLE_ROOT_ENV]?.trim();
  if (override) {
    if (!(0, import_node_path7.isAbsolute)(override)) throw new Error(`${DURABLE_ROOT_ENV} must be an absolute path.`);
    return override;
  }
  const agentDir = env.PI_CODING_AGENT_DIR?.trim();
  return (0, import_node_path7.join)(agentDir || (0, import_node_path7.join)(home, ".pi", "agent"), "subagents");
}
function durableSessionsDir() {
  return (0, import_node_path7.join)(durableSubagentRoot(), "sessions");
}
function durableAttemptsDir() {
  return (0, import_node_path7.join)(durableSubagentRoot(), "attempts");
}
function durableSessionStateDir() {
  return (0, import_node_path7.join)(durableSubagentRoot(), "session-state");
}
function attemptPath(id) {
  if (!isSafeRunId(id)) throw new Error("Invalid run ID.");
  return (0, import_node_path7.join)(durableAttemptsDir(), `${id}.json`);
}
function parseArchivedAttempt(raw, id, sessionRoot = durableSessionsDir()) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return void 0;
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return void 0;
  const record = parsed;
  if (record.version !== ARCHIVE_VERSION) return void 0;
  const meta = record.meta;
  if (!meta || typeof meta !== "object" || Array.isArray(meta)) return void 0;
  if (meta.id !== id) return void 0;
  if (meta.status !== "completed") return void 0;
  if (typeof meta.startedAt !== "number" || !Number.isFinite(meta.startedAt)) return void 0;
  if (typeof meta.sessionId !== "string" || !isSafeRunId(meta.sessionId)) return void 0;
  if (typeof meta.cwd !== "string" || meta.cwd === "") return void 0;
  const recipe = meta.recipe;
  if (!recipe || typeof recipe !== "object" || recipe.version !== 1) return void 0;
  if (recipe.sessionId !== meta.sessionId) return void 0;
  if (typeof recipe.sessionDir !== "string" || !(recipe.sessionDir === sessionRoot || recipe.sessionDir.startsWith(sessionRoot.endsWith(import_node_path7.sep) ? sessionRoot : `${sessionRoot}${import_node_path7.sep}`))) return void 0;
  if (typeof recipe.cwd !== "string" || recipe.cwd === "") return void 0;
  return meta;
}
function readPublishedAttempt(id, requireReadable = false) {
  if (!isSafeRunId(id)) return void 0;
  let raw;
  try {
    raw = (0, import_node_fs6.readFileSync)(attemptPath(id), "utf-8");
  } catch (error) {
    if (requireReadable) throw error;
    return void 0;
  }
  return parseArchivedAttempt(raw, id);
}
function readArchivedAttempt(id) {
  const meta = readPublishedAttempt(id);
  return meta && !archiveSuperseded(meta) ? meta : void 0;
}
function statePath(sessionId) {
  if (!isSafeRunId(sessionId)) throw new Error("Invalid session ID.");
  return (0, import_node_path7.join)(durableSessionStateDir(), `${sessionId}.json`);
}
function stateSignature(path) {
  try {
    const stat = (0, import_node_fs6.statSync)(path);
    return `${stat.dev}:${stat.ino}:${stat.size}:${stat.mtimeMs}:${stat.ctimeMs}`;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return "missing";
  }
}
function parseArchivedSessionState(raw, sessionId) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return void 0;
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return void 0;
  const record = parsed;
  if (record.version !== ARCHIVE_STATUS_VERSION) return void 0;
  if (record.sessionId !== sessionId) return void 0;
  if (!isSafeRunId(record.attemptId)) return void 0;
  if (typeof record.status !== "string" || !NON_RESUMABLE_STATUSES.has(record.status)) return void 0;
  if (typeof record.startedAt !== "number" || !Number.isFinite(record.startedAt)) return void 0;
  return record;
}
var stateCache = /* @__PURE__ */ new Map();
function readArchivedSessionState(sessionId) {
  if (!isSafeRunId(sessionId)) return void 0;
  const path = statePath(sessionId);
  const signature = stateSignature(path);
  const cached = stateCache.get(path);
  if (cached && cached.signature === signature) return cached.state;
  let state;
  try {
    state = parseArchivedSessionState((0, import_node_fs6.readFileSync)(path, "utf-8"), sessionId);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    state = void 0;
  }
  stateCache.set(path, { signature, state });
  return state;
}
function archiveSuperseded(meta) {
  const state = readArchivedSessionState(meta.sessionId);
  if (!state) return false;
  return state.attemptId !== meta.id && state.startedAt >= meta.startedAt;
}

// shared-operation-coordinator/src/task-lifetime.ts
var MAX_TASK_LIFETIME_MS = 24 * 60 * 60 * 1e3;
function taskDeadline(startedAt, requestedDeadline) {
  return Math.min(startedAt + MAX_TASK_LIFETIME_MS, requestedDeadline ?? Infinity);
}

// shared-operation-coordinator/src/sqlite.ts
var import_node_module2 = require("node:module");
var nodeRequire = (0, import_node_module2.createRequire)(__location("shared-operation-coordinator/src/sqlite.ts").url);

// shared-operation-coordinator/src/compatibility.ts
var OPERATION_RECORD_VERSION = 1;
var LAYOUT = "coordination_layout";
var PROTOCOL_FLOOR = "coordination_protocol_min";
var RECORD_VERSION = "operation_record_version";
var RECORD_STATES = {
  owner: ["parent-session", "worker-conversation"],
  operation: ["running", "terminal"],
  health: ["active", "unmonitored", "lost"],
  outcome: ["succeeded", "failed", "cancelled", "lost"],
  wait: ["registering", "parking", "waiting", "ready", "resuming", "held", "consumed", "cancelled"],
  claim: ["claimed", "published", "released", "invalidated"],
  outbox: ["pending", "claimed", "delivered", "acknowledged", "voided"],
  outboxType: ["dependency-ready", "assignment-outcome"],
  launchIntent: ["accepted", "returned"],
  launchAttempt: ["prepared", "spawned"]
};
var unknownLayout = `NOT EXISTS (SELECT 1 FROM schema_meta layout, schema_meta schema, schema_meta floor, schema_meta record
    WHERE layout.key='${LAYOUT}' AND schema.key='schema_version' AND floor.key='${PROTOCOL_FLOOR}'
    AND record.key='${RECORD_VERSION}' AND record.value='${OPERATION_RECORD_VERSION}'
    AND ((layout.value='1' AND schema.value IN ('4','5') AND floor.value='1')
        OR (layout.value='2' AND schema.value='6' AND floor.value='2')))`;
var launchIntentStates = RECORD_STATES.launchIntent.map((state) => `'${state}'`).join(",");

// shared-operation-coordinator/src/background-requests.ts
var pendingPredicate = "key GLOB 'background-request-v1:*' AND CASE WHEN json_valid(value) THEN COALESCE(json_extract(value, '$.state'), '') != 'returned' ELSE 1 END";
var BACKGROUND_PENDING_QUERY = `SELECT value FROM coordinator_state INDEXED BY background_requests_pending WHERE ${pendingPredicate} ORDER BY key LIMIT ?`;

// shared-operation-coordinator/src/shared-observation.ts
var SHARED_OBSERVATION_CAPABILITY = "embedded-shared-observation-v1";
var SHARED_OBSERVATION_SCOPE = SHARED_OBSERVATION_CAPABILITY;
var EPOCH_KEY = `${SHARED_OBSERVATION_SCOPE}:epoch`;
var SCHEDULING_KEY = `${SHARED_OBSERVATION_SCOPE}:scheduling`;

// shared-operation-coordinator/src/supervisor-reviews.ts
var SUMMARY_COLUMNS = `r.seq, r.id, r.kind, r.owner_json, r.scenario, r.subject, r.reason,
    r.outcome_revision, r.evidence_revision, r.revision, r.decision, r.created_at, r.opened_at, r.decided_at,
    r.timing_rating, r.advice_rating, r.timing_rated_at, r.advice_rated_at`;
var DELIVERY_COLUMNS = `d.delivery_id, d.approved_text, d.queued_at, d.attempts, d.last_attempt_at,
    d.stale_at, d.entry_id, d.delivered_at, d.receipted_at`;
var DETAIL_QUERY = `SELECT ${SUMMARY_COLUMNS}, d.status, r.evidence_json, r.original_text, r.verification, ${DELIVERY_COLUMNS}
    FROM supervisor_reviews r LEFT JOIN supervisor_review_deliveries d ON d.review_seq = r.seq`;

// shared-operation-coordinator/src/supervisor-review-schema.ts
var SUPERVISOR_RECIPIENT_INDEX = `CREATE INDEX IF NOT EXISTS supervisor_recipient ON supervisor_reviews(
    json_extract(owner_json, '$.workspace'), json_extract(owner_json, '$.sessionId'), seq)
    WHERE decision = 'confirmed' AND json_extract(owner_json, '$.kind') = 'parent-session'
    AND json_extract(owner_json, '$.assignmentId') IS NULL`;
var SUPERVISOR_DELIVERY_CLAIMS_DDL = `CREATE TABLE IF NOT EXISTS supervisor_delivery_claims (
    review_seq INTEGER PRIMARY KEY REFERENCES supervisor_review_deliveries(review_seq),
    claim_id TEXT NOT NULL,
    writer_id TEXT NOT NULL
)`;
var SUPERVISOR_RECIPIENT_REVISION_DDL = `CREATE TRIGGER IF NOT EXISTS supervisor_recipient_enqueue
    AFTER INSERT ON supervisor_review_deliveries WHEN NEW.status = 'pending' BEGIN
    INSERT INTO coordinator_state(key, value)
    SELECT 'supervisor-recipient:' || json_array(json_extract(owner_json, '$.workspace'), json_extract(owner_json, '$.sessionId')), '1'
    FROM supervisor_reviews WHERE seq = NEW.review_seq AND decision = 'confirmed'
        AND json_extract(owner_json, '$.kind') = 'parent-session' AND json_extract(owner_json, '$.assignmentId') IS NULL
    ON CONFLICT(key) DO UPDATE SET value = CAST(value AS INTEGER) + 1;
END`;
var SUPERVISOR_REVIEW_DDL = [
  `CREATE TABLE IF NOT EXISTS supervisor_reviews (
        seq INTEGER PRIMARY KEY,
        id TEXT NOT NULL UNIQUE,
        kind TEXT NOT NULL CHECK(kind IN ('review', 'missed-trigger')),
        owner_json TEXT NOT NULL,
        scenario TEXT NOT NULL,
        subject TEXT NOT NULL,
        outcome_revision TEXT NOT NULL,
        evidence_revision TEXT NOT NULL,
        evidence_json TEXT NOT NULL,
        reason TEXT NOT NULL,
        original_text TEXT,
        verification TEXT,
        decision TEXT CHECK(decision IN ('pending', 'confirmed', 'dismissed', 'stale')),
        revision INTEGER NOT NULL DEFAULT 1,
        created_at INTEGER NOT NULL,
        opened_at INTEGER,
        decided_at INTEGER,
        timing_rating TEXT,
        advice_rating TEXT,
        timing_rated_at INTEGER,
        advice_rated_at INTEGER,
        UNIQUE(owner_json, kind, scenario, subject, outcome_revision, evidence_revision),
        CHECK((kind = 'review') = (original_text IS NOT NULL AND verification IS NOT NULL AND decision IS NOT NULL))
    )`,
  `CREATE INDEX IF NOT EXISTS supervisor_pending_owner ON supervisor_reviews(owner_json, seq) WHERE decision = 'pending'`,
  `CREATE INDEX IF NOT EXISTS supervisor_pending ON supervisor_reviews(seq) WHERE decision = 'pending'`,
  `CREATE INDEX IF NOT EXISTS supervisor_history_owner ON supervisor_reviews(owner_json, seq)`,
  SUPERVISOR_RECIPIENT_INDEX,
  `CREATE TABLE IF NOT EXISTS supervisor_review_deliveries (
        review_seq INTEGER PRIMARY KEY REFERENCES supervisor_reviews(seq),
        delivery_id TEXT NOT NULL UNIQUE,
        approved_text TEXT NOT NULL,
        status TEXT NOT NULL CHECK(status IN ('pending', 'stale', 'delivered')),
        queued_at INTEGER NOT NULL,
        attempts INTEGER NOT NULL DEFAULT 0,
        last_attempt_at INTEGER,
        stale_at INTEGER,
        entry_id TEXT,
        delivered_at INTEGER,
        receipted_at INTEGER,
        CHECK((status = 'delivered') = (entry_id IS NOT NULL AND delivered_at IS NOT NULL AND receipted_at IS NOT NULL))
    )`,
  `CREATE INDEX IF NOT EXISTS supervisor_pending_deliveries ON supervisor_review_deliveries(review_seq) WHERE status = 'pending'`,
  `CREATE TABLE IF NOT EXISTS supervisor_review_attempts (
        review_seq INTEGER NOT NULL REFERENCES supervisor_review_deliveries(review_seq),
        attempt_id TEXT NOT NULL,
        started_at INTEGER NOT NULL,
        PRIMARY KEY (review_seq, attempt_id)
    ) WITHOUT ROWID`,
  SUPERVISOR_DELIVERY_CLAIMS_DDL,
  SUPERVISOR_RECIPIENT_REVISION_DDL
];
var SUPERVISOR_HANDOFF_CHANGES = {
  supervisor_owner_review_change: `CREATE TRIGGER IF NOT EXISTS supervisor_owner_review_change AFTER UPDATE ON supervisor_reviews
    WHEN NEW.scenario IN ('scope-review', 'commitment-followup') BEGIN
    INSERT INTO supervisor_event_changes(event_seq, workspace, session_id, trigger_type, result)
    SELECT seq, workspace, session_id, trigger_type, result FROM supervisor_events WHERE id = NEW.subject;
END`,
  supervisor_owner_delivery_change: `CREATE TRIGGER IF NOT EXISTS supervisor_owner_delivery_change AFTER UPDATE ON supervisor_review_deliveries
    BEGIN
    INSERT INTO supervisor_event_changes(event_seq, workspace, session_id, trigger_type, result)
    SELECT e.seq, e.workspace, e.session_id, e.trigger_type, e.result FROM supervisor_reviews r
    JOIN supervisor_events e ON e.id = r.subject WHERE r.seq = NEW.review_seq AND r.scenario IN ('scope-review', 'commitment-followup');
END`,
  supervisor_handoff_review_change: `CREATE TRIGGER IF NOT EXISTS supervisor_handoff_review_change AFTER UPDATE ON supervisor_reviews
    WHEN NEW.scenario = 'unverified-handoff' BEGIN
    INSERT INTO supervisor_event_changes(event_seq, workspace, session_id, trigger_type, result)
    SELECT seq, workspace, session_id, trigger_type, result FROM supervisor_events WHERE id = NEW.subject;
END`,
  supervisor_handoff_delivery_change: `CREATE TRIGGER IF NOT EXISTS supervisor_handoff_delivery_change AFTER UPDATE ON supervisor_review_deliveries
    WHEN EXISTS (SELECT 1 FROM supervisor_reviews WHERE seq = NEW.review_seq AND scenario = 'unverified-handoff') BEGIN
    INSERT INTO supervisor_event_changes(event_seq, workspace, session_id, trigger_type, result)
    SELECT e.seq, e.workspace, e.session_id, e.trigger_type, e.result FROM supervisor_reviews r
    JOIN supervisor_events e ON e.id = r.subject WHERE r.seq = NEW.review_seq;
END`
};
var SUPERVISOR_EVENT_SUBJECT = `COALESCE(json_extract(observation_json, '$.subjectId'), json_extract(observation_json, '$.outcomeRevision'))`;
var SUPERVISOR_EVENT_BRANCH = `json_extract(observation_json, '$.branch')`;
var SUPERVISOR_EVENT_SCOPE_REVISION = `json_extract(observation_json, '$.outcomeRevision')`;
var SUPERVISOR_ACCEPTED_FINDING = `json_extract(observation_json, '$.investigation.status') = 'accepted'`;
var SUPERVISOR_PENDING_PUBLICATION = `json_extract(observation_json, '$.publishReview') = 1 AND review_id IS NULL`;
var SUPERVISOR_MEMORY_DDL = [
  `CREATE INDEX IF NOT EXISTS supervisor_events_subject ON supervisor_events(workspace, session_id, ${SUPERVISOR_EVENT_SUBJECT}, seq)`,
  `CREATE INDEX IF NOT EXISTS supervisor_events_subject_branch ON supervisor_events(workspace, session_id, ${SUPERVISOR_EVENT_SUBJECT}, ${SUPERVISOR_EVENT_BRANCH}, seq)`,
  `CREATE INDEX IF NOT EXISTS supervisor_events_pending_publication ON supervisor_events(seq) WHERE ${SUPERVISOR_PENDING_PUBLICATION}`,
  `CREATE INDEX IF NOT EXISTS supervisor_events_accepted_scope ON supervisor_events(workspace, session_id,
        ${SUPERVISOR_EVENT_SUBJECT}, ${SUPERVISOR_EVENT_SCOPE_REVISION}, seq) WHERE ${SUPERVISOR_ACCEPTED_FINDING}`
];
var SUPERVISOR_EVENT_DDL = [
  `CREATE TABLE IF NOT EXISTS supervisor_events (
        seq INTEGER PRIMARY KEY,
        id TEXT NOT NULL UNIQUE,
        workspace TEXT NOT NULL,
        session_id TEXT NOT NULL,
        trigger_type TEXT NOT NULL,
        result TEXT NOT NULL,
        observation_json TEXT NOT NULL,
        diagnosis TEXT,
        requested INTEGER NOT NULL DEFAULT 0,
        review_id TEXT REFERENCES supervisor_reviews(id),
        missed_id TEXT REFERENCES supervisor_reviews(id)
    )`,
  ...["workspace", "session_id", "workspace, session_id"].flatMap((scope) => ["", "trigger_type, ", "result, ", "trigger_type, result, "].map((filters, i) => `CREATE INDEX IF NOT EXISTS supervisor_events_${scope.replace(/, /g, "_")}_${i}
             ON supervisor_events(${scope}, ${filters}seq)`)),
  `CREATE INDEX IF NOT EXISTS supervisor_events_requested
     ON supervisor_events(workspace, session_id, seq) WHERE requested = 1`,
  ...SUPERVISOR_MEMORY_DDL,
  `CREATE TABLE IF NOT EXISTS supervisor_event_changes (
        seq INTEGER PRIMARY KEY,
        event_seq INTEGER NOT NULL REFERENCES supervisor_events(seq),
        workspace TEXT NOT NULL,
        session_id TEXT NOT NULL,
        trigger_type TEXT NOT NULL,
        result TEXT NOT NULL
    )`,
  ...["workspace", "session_id", "workspace, session_id"].flatMap((scope) => ["", "trigger_type, ", "result, ", "trigger_type, result, "].map((filters, i) => `CREATE INDEX IF NOT EXISTS supervisor_event_changes_${scope.replace(/, /g, "_")}_${i}
             ON supervisor_event_changes(${scope}, ${filters}seq)`)),
  ...["INSERT", "UPDATE"].map((action) => `CREATE TRIGGER IF NOT EXISTS supervisor_events_${action.toLowerCase()}_change
        AFTER ${action} ON supervisor_events BEGIN
        INSERT INTO supervisor_event_changes(event_seq, workspace, session_id, trigger_type, result)
        VALUES(NEW.seq, NEW.workspace, NEW.session_id, NEW.trigger_type, NEW.result);
        END`),
  `CREATE TRIGGER IF NOT EXISTS supervisor_events_review_change AFTER UPDATE ON supervisor_reviews
        WHEN NEW.scenario = 'stall-diagnosis' BEGIN
        INSERT INTO supervisor_event_changes(event_seq, workspace, session_id, trigger_type, result)
        SELECT seq, workspace, session_id, trigger_type, result FROM supervisor_events WHERE id = NEW.subject;
        END`,
  `CREATE TRIGGER IF NOT EXISTS supervisor_events_delivery_change AFTER UPDATE ON supervisor_review_deliveries BEGIN
        INSERT INTO supervisor_event_changes(event_seq, workspace, session_id, trigger_type, result)
        SELECT e.seq, e.workspace, e.session_id, e.trigger_type, e.result FROM supervisor_reviews r
        JOIN supervisor_events e ON e.id = r.subject WHERE r.seq = NEW.review_seq AND r.scenario = 'stall-diagnosis';
    END`,
  ...Object.values(SUPERVISOR_HANDOFF_CHANGES)
];

// shared-operation-coordinator/src/supervisor-work.ts
var lifetimeMs = 24 * 60 * 6e4;
var SUPERVISOR_WORK_DDL = [
  `CREATE TABLE IF NOT EXISTS supervisor_work (
        id TEXT PRIMARY KEY REFERENCES supervisor_events(id), chain TEXT NOT NULL, parent TEXT UNIQUE,
        session_file TEXT NOT NULL, question TEXT, reason TEXT NOT NULL, due INTEGER NOT NULL, expires INTEGER NOT NULL,
        ready INTEGER NOT NULL, fence INTEGER NOT NULL DEFAULT 0, owner TEXT, lease_until INTEGER,
        status TEXT NOT NULL DEFAULT 'queued', detail TEXT, slot INTEGER NOT NULL DEFAULT 0,
        CHECK(status IN ('queued','running','ran','failed','expired','cancelled'))
    )`,
  `CREATE INDEX IF NOT EXISTS supervisor_work_ready ON supervisor_work(ready, id) WHERE status IN ('queued','running')`,
  `CREATE TABLE IF NOT EXISTS supervisor_work_attempts (
        work TEXT NOT NULL REFERENCES supervisor_work(id), slot INTEGER NOT NULL, chain TEXT NOT NULL,
        branch TEXT NOT NULL, launch_json TEXT, PRIMARY KEY(work, slot)
    ) WITHOUT ROWID`,
  `CREATE INDEX IF NOT EXISTS supervisor_work_attempts_chain ON supervisor_work_attempts(chain)`,
  `CREATE TABLE IF NOT EXISTS supervisor_current_finding (
        workspace TEXT NOT NULL, session_id TEXT NOT NULL, subject TEXT NOT NULL, revision TEXT NOT NULL,
        event_id TEXT NOT NULL, PRIMARY KEY(workspace, session_id, subject, revision)
    ) WITHOUT ROWID`,
  `CREATE TRIGGER IF NOT EXISTS supervisor_finding_accepted AFTER UPDATE OF observation_json ON supervisor_events
        WHEN json_extract(NEW.observation_json, '$.investigation.status') = 'accepted'
        AND json_extract(OLD.observation_json, '$.investigation.status') IS NOT 'accepted' BEGIN
        INSERT INTO supervisor_current_finding VALUES(NEW.workspace, NEW.session_id, COALESCE(json_extract(NEW.observation_json, '$.subjectId'), json_extract(NEW.observation_json, '$.outcomeRevision')),
            json_extract(NEW.observation_json, '$.outcomeRevision'), NEW.id)
        ON CONFLICT(workspace, session_id, subject, revision) DO UPDATE SET event_id=excluded.event_id;
    END`
];

// shared-operation-coordinator/src/schema.ts
var RESULT_ADMISSION_FENCE = `CREATE TRIGGER IF NOT EXISTS result_scope_admission_v1
    BEFORE INSERT ON operations
    WHEN NEW.observer_kind = 'local-supervisor'
      AND COALESCE(json_extract(NEW.supervision_json, '$.resultAdapter'), 0) != 1
      AND EXISTS (SELECT 1 FROM coordinator_state
          WHERE key LIKE 'result-scope-v1:%'
            AND (json_extract(NEW.supervision_json, '$.resultScope') IS NULL
              OR key = 'result-scope-v1:' || json_extract(NEW.supervision_json, '$.resultScope')))
    BEGIN SELECT RAISE(ABORT, 'permission-unavailable: legacy launch into managed result scope'); END`;
var BACKGROUND_CALLBACK_DDL = [
  `CREATE TABLE IF NOT EXISTS background_parent_callbacks (
        operation_id TEXT PRIMARY KEY REFERENCES operations(operation_id),
        owner_kind TEXT NOT NULL CHECK(owner_kind='parent-session'),
        owner_workspace TEXT NOT NULL,
        owner_session_id TEXT NOT NULL
    )`,
  `CREATE TRIGGER IF NOT EXISTS background_parent_callback_registration
        AFTER INSERT ON operations
        WHEN NEW.owner_kind='parent-session' AND NEW.observer_kind='local-supervisor'
        BEGIN INSERT OR IGNORE INTO background_parent_callbacks(operation_id,owner_kind,owner_workspace,owner_session_id)
            VALUES(NEW.operation_id,NEW.owner_kind,NEW.owner_workspace,NEW.owner_session_id); END`,
  `CREATE INDEX IF NOT EXISTS background_parent_callbacks_owner ON background_parent_callbacks(owner_kind,owner_workspace,owner_session_id,operation_id)`,
  `CREATE INDEX IF NOT EXISTS operations_background_recent ON operations(terminal_at,operation_id) WHERE observer_kind='local-supervisor' AND terminal_revision>0`,
  `CREATE INDEX IF NOT EXISTS operations_background_owner_recent ON operations(owner_kind,owner_workspace,owner_session_id,terminal_at,operation_id) WHERE observer_kind='local-supervisor' AND terminal_revision>0`,
  `CREATE INDEX IF NOT EXISTS operations_background_parent_seed ON operations(operation_id) WHERE owner_kind='parent-session' AND observer_kind='local-supervisor'`,
  `CREATE TABLE IF NOT EXISTS background_parent_callback_migration (
        singleton INTEGER PRIMARY KEY CHECK(singleton=1),
        after_operation_id TEXT NOT NULL,
        through_operation_id TEXT NOT NULL,
        done INTEGER NOT NULL CHECK(done IN (0,1))
    )`,
  `INSERT OR IGNORE INTO background_parent_callback_migration(singleton,after_operation_id,through_operation_id,done)
        SELECT 1,'',COALESCE(MAX(operation_id),''),CASE WHEN MAX(operation_id) IS NULL THEN 1 ELSE 0 END
        FROM operations WHERE owner_kind='parent-session' AND observer_kind='local-supervisor'`
];
var ASSIGNMENT_ATTEMPTS_DDL = `CREATE TABLE IF NOT EXISTS assignment_attempts (
    attempt_id TEXT PRIMARY KEY,
    assignment_id TEXT NOT NULL REFERENCES assignment_bindings (assignment_id)
)`;
var ASSIGNMENT_ATTEMPT_COLUMN = `assignment_attempt_id TEXT REFERENCES assignment_attempts (attempt_id)`;
var ASSIGNMENT_CLEANUP_INDEX = `CREATE INDEX IF NOT EXISTS operations_assignment_cleanup
    ON operations (operation_id, assignment_attempt_id)
    WHERE assignment_attempt_id IS NOT NULL`;
function needsAssignmentCleanup(row) {
  return `(${row}.terminal_revision = 0 OR ${row}.terminal_outcome = 'lost' OR EXISTS (
        SELECT 1 FROM operation_evidence e WHERE e.operation_id = ${row}.operation_id
          AND e.terminal_revision = ${row}.terminal_revision AND e.kind = 'terminal-record'
          AND (e.summary LIKE '%groupCleanup=unproven%' OR e.summary LIKE '%groupCleanup=taskkill%')))`;
}
var CLEANUP_FOR_ASSIGNMENT = `SELECT op.operation_id, op.supervision_host_id
    FROM assignment_attempts a JOIN operations op ON op.assignment_attempt_id = a.attempt_id
    WHERE a.assignment_id = NEW.assignment_id AND ${needsAssignmentCleanup("op")}`;
var PENDING_CLEANUP_DDL = [
  `CREATE TABLE IF NOT EXISTS assignment_cleanup_pending (
        operation_id TEXT PRIMARY KEY REFERENCES operations(operation_id),
        supervision_host_id TEXT
    ) WITHOUT ROWID`,
  `CREATE INDEX assignment_cleanup_host ON assignment_cleanup_pending(supervision_host_id, operation_id)`,
  `CREATE INDEX assignment_attempts_by_assignment ON assignment_attempts(assignment_id, attempt_id)`,
  `CREATE INDEX operations_by_assignment_attempt ON operations(assignment_attempt_id)
        WHERE assignment_attempt_id IS NOT NULL`,
  `CREATE TRIGGER assignment_cleanup_enqueue AFTER INSERT ON assignment_outcomes BEGIN
        INSERT INTO assignment_cleanup_pending ${CLEANUP_FOR_ASSIGNMENT};
    END`,
  `CREATE TRIGGER assignment_cleanup_terminal AFTER UPDATE OF terminal_revision ON operations
        WHEN NEW.assignment_attempt_id IS NOT NULL AND NEW.terminal_revision > 0 AND NOT ${needsAssignmentCleanup("NEW")} BEGIN
        DELETE FROM assignment_cleanup_pending WHERE operation_id = NEW.operation_id;
    END`,
  `CREATE TRIGGER assignment_cleanup_transfer AFTER UPDATE OF supervision_host_id ON operations
        WHEN NEW.assignment_attempt_id IS NOT NULL AND NEW.supervision_host_id IS NOT OLD.supervision_host_id BEGIN
        UPDATE assignment_cleanup_pending SET supervision_host_id = NEW.supervision_host_id WHERE operation_id = NEW.operation_id;
    END`,
  `CREATE TRIGGER assignment_cleanup_verified AFTER INSERT ON coordinator_state
        WHEN NEW.key GLOB 'assignment-cleanup-verified:*' BEGIN
        DELETE FROM assignment_cleanup_pending WHERE operation_id = substr(NEW.key, length('assignment-cleanup-verified:') + 1);
    END`
];
var DDL = [
  `CREATE TABLE task_cancellation_authorities (
        credential_hash TEXT PRIMARY KEY,
        request_json TEXT NOT NULL,
        directory TEXT NOT NULL
    )`,
  `CREATE TABLE task_cancellation_requests (
        owner_key TEXT NOT NULL,
        request_key TEXT NOT NULL,
        operation_id TEXT NOT NULL REFERENCES operations (operation_id),
        intent_json TEXT NOT NULL,
        result_json TEXT,
        state TEXT NOT NULL CHECK (state IN ('accepted', 'stop-requested')),
        PRIMARY KEY (owner_key, request_key)
    )`,
  `CREATE TABLE assignment_repairs (
        fault_key TEXT PRIMARY KEY,
        assignment_id TEXT NOT NULL,
        wait_id TEXT NOT NULL,
        generation INTEGER NOT NULL,
        fault_json TEXT NOT NULL,
        claim_id TEXT NOT NULL
    )`,
  `CREATE TABLE schema_meta (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
    )`,
  `CREATE TABLE operations (
        operation_id TEXT PRIMARY KEY,
        task_id TEXT NOT NULL UNIQUE,
        launch_token TEXT NOT NULL,
        owner_kind TEXT NOT NULL,
        owner_session_id TEXT NOT NULL,
        owner_workspace TEXT NOT NULL,
        owner_branch_id TEXT,
        owner_goal_id TEXT,
        ${ASSIGNMENT_ATTEMPT_COLUMN},
        observer_kind TEXT NOT NULL,
        observer_version TEXT NOT NULL,
        supervision_json TEXT,
        supervision_host_id TEXT,
        authority_ref TEXT,
        intent_ref TEXT,
        phase TEXT NOT NULL,
        health TEXT NOT NULL,
        health_reason TEXT,
        terminal_revision INTEGER NOT NULL DEFAULT 0,
        terminal_outcome TEXT,
        terminal_event_id TEXT,
        terminal_detail_lost INTEGER NOT NULL DEFAULT 0,
        terminal_reason TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        terminal_at INTEGER
    )`,
  ...BACKGROUND_CALLBACK_DDL,
  `CREATE INDEX operations_owner ON operations (owner_kind, owner_session_id)`,
  `CREATE INDEX operations_phase ON operations (phase)`,
  `CREATE INDEX operations_running_supervisor ON operations (phase, supervision_host_id)`,
  ASSIGNMENT_CLEANUP_INDEX,
  // Discovery leadership is separate from per-operation supervision. The token
  // fences stale acquisition and release; the host id is checked with process
  // identity before a replacement.
  `CREATE TABLE discovery_claims (
        scope TEXT PRIMARY KEY,
        host_id TEXT NOT NULL,
        token TEXT NOT NULL,
        claimed_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
    )`,
  // Small shared state for change notification. The table is additive so an
  // older reader that understands schema version 1 can safely ignore it.
  `CREATE TABLE coordinator_state (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
    )`,
  `CREATE TABLE operation_evidence (
        operation_id TEXT NOT NULL REFERENCES operations (operation_id),
        terminal_revision INTEGER NOT NULL,
        ordinal INTEGER NOT NULL,
        kind TEXT NOT NULL,
        ref TEXT NOT NULL,
        summary TEXT,
        detail_lost INTEGER NOT NULL DEFAULT 0,
        bytes INTEGER,
        captured_at INTEGER NOT NULL,
        PRIMARY KEY (operation_id, terminal_revision, ordinal)
    )`,
  `CREATE TABLE waits (
        dispatch_disarmed INTEGER NOT NULL DEFAULT 0,
        wait_id TEXT NOT NULL,
        generation INTEGER NOT NULL,
        owner_kind TEXT NOT NULL,
        owner_session_id TEXT NOT NULL,
        owner_workspace TEXT NOT NULL,
        owner_branch_id TEXT,
        owner_goal_id TEXT,
        phase TEXT NOT NULL,
        phase_reason TEXT,
        cancel_epoch INTEGER NOT NULL DEFAULT 0,
        continuation_note TEXT NOT NULL,
        park_json TEXT,
        origin_json TEXT,
        settled_at INTEGER,
        acknowledged_at INTEGER,
        acknowledgement_json TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        PRIMARY KEY (wait_id, generation)
    )`,
  // At most one generation per owner identity (session + branch) may be pending.
  `CREATE UNIQUE INDEX waits_one_pending_per_owner
        ON waits (owner_kind, owner_session_id, coalesce(owner_branch_id, ''))
        WHERE phase NOT IN ('consumed', 'cancelled') AND dispatch_disarmed = 0`,
  `CREATE INDEX waits_owner ON waits (owner_kind, owner_session_id)`,
  `CREATE TABLE wait_dependencies (
        wait_id TEXT NOT NULL,
        generation INTEGER NOT NULL,
        ordinal INTEGER NOT NULL,
        operation_id TEXT NOT NULL REFERENCES operations (operation_id),
        link TEXT NOT NULL,
        terminal_revision INTEGER NOT NULL DEFAULT 0,
        terminal_outcome TEXT,
        settled_at INTEGER,
        PRIMARY KEY (wait_id, generation, operation_id)
    )`,
  `CREATE INDEX wait_dependencies_operation ON wait_dependencies (operation_id, terminal_revision)`,
  `CREATE TABLE resume_claims (
        claim_id TEXT PRIMARY KEY,
        wait_id TEXT NOT NULL,
        generation INTEGER NOT NULL,
        cancel_epoch INTEGER NOT NULL,
        claim_token TEXT NOT NULL UNIQUE,
        state TEXT NOT NULL,
        attempt_id TEXT UNIQUE,
        launch_token TEXT,
        lease_json TEXT NOT NULL,
        reserved_checkpoint_id TEXT NOT NULL,
        claimed_at INTEGER NOT NULL,
        published_at INTEGER,
        released_at INTEGER,
        invalidated_at INTEGER,
        reason TEXT
    )`,
  `CREATE UNIQUE INDEX resume_claims_one_active
        ON resume_claims (wait_id, generation)
        WHERE state IN ('claimed', 'published')`,
  `CREATE TABLE evidence_reads (
        wait_id TEXT NOT NULL,
        generation INTEGER NOT NULL,
        operation_id TEXT NOT NULL,
        terminal_revision INTEGER NOT NULL,
        reader_kind TEXT NOT NULL,
        reader_session_id TEXT NOT NULL,
        reader_workspace TEXT NOT NULL,
        reader_branch_id TEXT,
        reader_goal_id TEXT,
        read_at INTEGER NOT NULL,
        PRIMARY KEY (wait_id, generation, operation_id, terminal_revision)
    )`,
  `CREATE TABLE evidence_pins (
        pin_id TEXT PRIMARY KEY,
        wait_id TEXT NOT NULL,
        generation INTEGER NOT NULL,
        operation_id TEXT NOT NULL,
        terminal_revision INTEGER NOT NULL,
        kind TEXT NOT NULL,
        ref TEXT NOT NULL,
        summary TEXT,
        detail_lost INTEGER NOT NULL DEFAULT 0,
        bytes INTEGER,
        pinned_at INTEGER NOT NULL,
        released_at INTEGER,
        release_reason TEXT
    )`,
  `CREATE UNIQUE INDEX evidence_pins_reference
        ON evidence_pins (wait_id, generation, operation_id, terminal_revision, kind, ref)`,
  `CREATE INDEX evidence_pins_operation ON evidence_pins (operation_id, terminal_revision, released_at)`,
  `CREATE TABLE outbox_events (
        event_type TEXT NOT NULL DEFAULT 'dependency-ready',
        event_id TEXT PRIMARY KEY,
        operation_id TEXT NOT NULL,
        terminal_revision INTEGER NOT NULL,
        wait_id TEXT NOT NULL,
        generation INTEGER NOT NULL,
        recipient_kind TEXT NOT NULL,
        recipient_session_id TEXT NOT NULL,
        recipient_workspace TEXT NOT NULL,
        recipient_branch_id TEXT,
        recipient_goal_id TEXT,
        state TEXT NOT NULL,
        attempts INTEGER NOT NULL DEFAULT 0,
        dispatch_claim_json TEXT,
        created_at INTEGER NOT NULL,
        claimed_at INTEGER,
        delivered_at INTEGER,
        acknowledged_at INTEGER,
        voided_at INTEGER,
        reason TEXT,
        UNIQUE (operation_id, terminal_revision, wait_id, generation)
    )`,
  `CREATE INDEX outbox_recipient ON outbox_events (recipient_kind, recipient_session_id, state)`,
  `CREATE INDEX outbox_wait ON outbox_events (wait_id, generation)`,
  `CREATE TABLE assignment_outcomes (
        assignment_id TEXT PRIMARY KEY,
        event_id TEXT NOT NULL UNIQUE,
        record_json TEXT NOT NULL
    )`,
  `CREATE TABLE assignment_bindings (
        assignment_id TEXT PRIMARY KEY,
        owner_json TEXT NOT NULL,
        recipient_json TEXT NOT NULL
    )`,
  ASSIGNMENT_ATTEMPTS_DDL,
  `CREATE TABLE assignment_outcome_waits (
        assignment_id TEXT NOT NULL REFERENCES assignment_outcomes (assignment_id),
        wait_id TEXT NOT NULL,
        generation INTEGER NOT NULL,
        PRIMARY KEY (wait_id, generation)
    )`,
  RESULT_ADMISSION_FENCE,
  ...PENDING_CLEANUP_DDL,
  ...SUPERVISOR_REVIEW_DDL,
  ...SUPERVISOR_EVENT_DDL,
  ...SUPERVISOR_WORK_DDL
];

// shared-sandbox-core.ts
var SHELL_EXECUTABLE_NAMES = Object.freeze([
  "sh",
  "bash",
  "zsh",
  "dash",
  "ksh",
  "ksh93",
  "mksh",
  "pdksh",
  "ash",
  "csh",
  "tcsh",
  "fish",
  "yash",
  "posh",
  "rbash",
  "busybox",
  "pwsh",
  "powershell",
  "cmd"
]);
var CREDENTIAL_LOCATIONS = [
  ".ssh",
  ".aws",
  ".config/gh",
  ".config/gcloud",
  ".azure",
  ".kube",
  ".docker/config.json",
  ".npmrc",
  ".netrc",
  ".git-credentials",
  ".pi/agent/auth.json"
];
var BROAD_CREDENTIAL_LOCATIONS = [
  "Library/Keychains",
  ".claude/.credentials.json",
  ".claude.json",
  ".gnupg",
  ".codex/auth.json",
  ".cargo/credentials.toml",
  ".cargo/credentials",
  ".pgpass",
  ".config/rclone"
];
var STORED_CREDENTIAL_LOCATIONS = [...CREDENTIAL_LOCATIONS, ...BROAD_CREDENTIAL_LOCATIONS];
var RUNTIME_ROOTS = ["/usr", "/bin", "/sbin", "/lib", "/lib64", "/System/Library", "/System/Cryptexes", "/Library/Apple", "/Library/Developer", "/opt/homebrew"];
var READ_RUNTIME_ROOTS = [...RUNTIME_ROOTS, "/dev"];
var RECOVERY_SNAPSHOT_INTERVAL_MS = 15 * 60 * 1e3;

// assignment-outcomes.ts
var closedHosts = globalThis.__assignmentOutcomeClosedHosts ??= /* @__PURE__ */ new Set();

// registry.ts
var import_node_fs7 = require("node:fs");
var import_node_module3 = require("node:module");
var import_node_os4 = require("node:os");
var import_node_path8 = require("node:path");

// shared-permission-blocker.ts
var PERMISSION_RESOURCES = Object.freeze([
  "credential-files",
  "process-inspection",
  "project-files",
  "outside-project-files",
  "runtime-control-files",
  "command-execution",
  "network-access",
  "unknown"
]);

// shared-failure-observations.ts
var INCIDENT_DISPOSITIONS = Object.freeze(["recovered", "superseded", "expected", "open"]);
var INTENT_ID_PATTERN = "^[A-Za-z0-9][A-Za-z0-9._:/-]{0,63}$";
var INTENT_ID = new RegExp(INTENT_ID_PATTERN);
var encoder = new TextEncoder();

// registry.ts
function baseDir() {
  const direct = directStorage.getStore();
  if (direct) return direct;
  const shared = sharedSubagentStorage.getStore();
  if (shared) return (0, import_node_path8.join)(shared, "subagents");
  return (0, import_node_path8.join)((0, import_node_fs7.realpathSync)((0, import_node_os4.tmpdir)()), "pi-better-subagents");
}
function runDir(id) {
  return (0, import_node_path8.join)(baseDir(), "runs", id);
}
function metaPathFor(id) {
  return (0, import_node_path8.join)(runDir(id), "meta.json");
}
var ABANDONED_LAUNCH_GRACE_MS = 60 * 60 * 1e3;
var nodeRequire2 = (0, import_node_module3.createRequire)(__location("registry.ts").url);
var lockPause = new Int32Array(new SharedArrayBuffer(4));
var metaCache = /* @__PURE__ */ new Map();
var registryIo = { fullDirectoryReads: 0, indexDirectoryReads: 0, metadataFileReads: 0, indexRevisionChecks: 0 };
function restoreTaskDeadline(meta) {
  if (meta.status !== "running" && meta.status !== "orphaned") return;
  meta.timing ??= { graceMs: 0 };
  meta.timing.ceilingAt = taskDeadline(meta.startedAt, meta.timing.ceilingAt);
}
function readMeta(id) {
  try {
    registryIo.metadataFileReads += 1;
    const meta = JSON.parse((0, import_node_fs7.readFileSync)(metaPathFor(id), "utf-8"));
    restoreTaskDeadline(meta);
    metaCache.set(id, meta);
    return meta;
  } catch (error) {
    metaCache.delete(id);
    if (error.code !== "ENOENT") return void 0;
    const archived = readArchivedAttempt(id);
    if (archived) metaCache.set(id, archived);
    return archived;
  }
}

// supervisor-client.mjs
var knownAssignment;
function supervisorAssignment(owner) {
  const runId = process.env[OPERATIONS_RUN_ID_ENV];
  if (!runId || !/^[a-zA-Z0-9_-]{1,128}$/.test(runId) || process.env[OPERATIONS_CONVERSATION_ID_ENV] !== owner.sessionId) return;
  const attemptId = process.env[OPERATIONS_ATTEMPT_ID_ENV] ?? runId;
  if (knownAssignment?.runId === runId && knownAssignment.agentDir === owner.agentDir && knownAssignment.sessionId === owner.sessionId && knownAssignment.workspace === owner.workspace && knownAssignment.ref.attemptId === attemptId) return knownAssignment.ref;
  try {
    if ((0, import_node_fs8.realpathSync)((0, import_pi_coding_agent.getAgentDir)()) !== owner.agentDir) return;
  } catch {
    return;
  }
  const binding = readMeta(runId)?.assignment;
  if (binding?.owner.kind !== "worker-conversation" || binding.owner.sessionId !== owner.sessionId || binding.owner.workspace !== owner.workspace) return;
  const ref = { assignmentId: binding.assignmentId, attemptId };
  knownAssignment = { runId, ...owner, ref };
  return ref;
}
async function openSupervisorClient(pi, ctx, signal) {
  const settings = createAgentSessionSettings(pi);
  settings.restore(ctx);
  const host = createCatalogHostAdapter();
  host.noteCatalogHostContext(ctx, () => settings.snapshot());
  let catalog;
  try {
    catalog = await openSharedCatalog(ctx.cwd, (0, import_pi_coding_agent.getAgentDir)(), ctx.sessionManager.getSessionId(), void 0, signal, host.catalogHostAuthority);
  } catch (error) {
    host.closeCatalogHost();
    throw error;
  }
  return {
    close() {
      catalog.close();
      host.closeCatalogHost();
    },
    review: catalog.review,
    decision: catalog.decision,
    sharedReadDiagnosis: catalog.sharedReadDiagnosis,
    async role() {
      settings.restore(ctx);
      const snapshot = await catalog.get(settings.snapshot());
      const selected = resolveSelection(snapshot, { roleId: "role.supervisor" });
      if (!selected.launchable || !selected.effective) return;
      const { instructions, model, effort } = selected.effective;
      return { revision: snapshot.revision, instructions, model: model.value, effort: effort.value };
    }
  };
}

// <stdin>
exports["catalog-host-admission.ts"] = catalog_host_admission_exports;
exports["supervisor-client.mjs"] = supervisor_client_exports;

  return module.exports;
};
