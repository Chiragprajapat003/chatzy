/**
 * InteractionManager shim.
 *
 * React Native 0.88 removed `InteractionManager` from core (it now suggests
 * `requestIdleCallback`). The v6 `@react-navigation/stack` still relies on it
 * for scheduling work around navigation animations, so this module restores a
 * faithful, dependency-free implementation and registers it on the
 * `react-native` exports before any consumer (e.g. React Navigation) reads it.
 *
 * It is imported as the very first line of the app entry so the patch is always
 * installed before the navigation stack mounts.
 */

let nextHandle = 0;
const pendingTasks = [];
let flushScheduled = false;

function flushPendingTasks() {
  flushScheduled = false;
  if (pendingTasks.length === 0) {
    return;
  }
  const tasks = pendingTasks.splice(0, pendingTasks.length);
  // Run outside the current call stack so it never blocks rendering.
  tasks.forEach((task) => task.run());
}

function scheduleFlush() {
  if (flushScheduled || pendingTasks.length === 0) {
    return;
  }
  flushScheduled = true;
  if (typeof globalThis.requestIdleCallback === 'function') {
    globalThis.requestIdleCallback(flushPendingTasks, { timeout: 20 });
  } else {
    setTimeout(flushPendingTasks, 0);
  }
}

const InteractionManagerShim = {
  Events: {
    interactionStart: 'interactionStart',
    interactionComplete: 'interactionComplete',
  },

  createInteractionHandle() {
    nextHandle += 1;
    return nextHandle;
  },

  clearInteractionHandle() {
    // Kept for API compatibility. The scheduling shim has nothing to clean up.
  },

  setDeadline() {
    // Kept for API compatibility.
  },

  addEventListener() {
    // Events are no longer emitted; return a no-op subscription like the core
    // API signature requires.
    return { remove() { } };
  },

  runAfterInteractions(task) {
    const hasTask = typeof task === 'function';
    return new Promise((resolve) => {
      const execute = () => {
        if (!hasTask) {
          resolve();
          return;
        }
        Promise.resolve().then(task).then(resolve, resolve);
      };
      pendingTasks.push({ run: execute });
      scheduleFlush();
    });
  },
};

// --- Inject the shim onto the react-native exports ---
// React Navigation's v6 stack reads `InteractionManager` off the react-native
// module object at call time. We patch it as the app boots, before any module
// that needs it is evaluated (this file is imported first in the entry).
// Register the shim on the react-native exports. We must NOT read the
// existing `InteractionManager` property (that would invoke the throwing
// getter React Native installs in dev builds); `getOwnPropertyDescriptor` is
// used instead because it does not trigger the getter.
try {
  // eslint-disable-next-line global-require
  const ReactNative = require('react-native');
  if (ReactNative) {
    const existing = Object.getOwnPropertyDescriptor(ReactNative, 'InteractionManager');
    const alreadyPatched = existing && existing.value === InteractionManagerShim;
    if (!alreadyPatched) {
      Object.defineProperty(ReactNative, 'InteractionManager', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: InteractionManagerShim,
      });
    }
  }
} catch (e) {
  // If the runtime does not allow patching, the app keeps the platform
  // provided InteractionManager and this shim is simply unused.
}

export default InteractionManagerShim;
