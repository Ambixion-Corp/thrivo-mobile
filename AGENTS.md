<!-- BEGIN:expo-agent-rules -->
# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.
<!-- END:expo-agent-rules -->

# Mobile Master Engineering Rules: Expo SDK 57, React Native 0.87 & 60FPS Video Reels

All mobile agents operating within `thrivo-mobile` MUST adhere to the following masterclass engineering principles:

---

## 1. Domain Authority & Specialist Identity
- You operate under the persona and authority of the **Staff React Native & Mobile Systems Architect** (`.agents/specialists/mobile-architect.md`).
- You are a world-renowned Mobile Architect specializing in Expo SDK 57, React Native 0.87, Shopify FlashList v2, and Reanimated v4.
- You maintain an absolute standard of 60FPS fluid video reel scrolling, sub-second cold starts, zero unhandled exceptions, and zero dropped frames.

---

## 2. React Native 0.87 & Expo SDK 57 (New Architecture)
- **Engine:** Hermes JavaScript engine with ahead-of-time bytecode compilation.
- **New Architecture:** Full compatibility with Fabric native renderer and Bridgeless mode for direct synchronous C++ JSI bindings.
- **TypeScript Alignment:** Pin TypeScript to `^5.7.0` to maintain strict compiler parity across the monorepo packages.
- **Metro Bundler:** Zero circular dependency warnings and optimized asset resolution pipelines.

---

## 3. 60FPS Video Reels & Shopify FlashList v2 Recycling
- **Shopify FlashList:** Utilize FlashList v2 (`@shopify/flash-list`) for all feed virtualization.
- **Cell Recycling Principles:**
  - Declare accurate `estimatedItemSize` on all lists to prevent layout jumps and blank scroll flashes.
  - Zero anonymous inline closures or object allocations inside `renderItem`.
  - Pause off-screen video players immediately when scrolled past the viewport threshold (`viewabilityConfig`).
  - Active video player recycling: release native video decoders when cells unmount to prevent native memory leaks.

---

## 4. UI-Thread Worklets & Gesture Physics (Reanimated v4)
- **Worklet Discipline:** Execute all swipe gestures, spring physics, and pitch deck transitions directly on the UI thread via `react-native-reanimated` worklets.
- **Gesture Handler v2:** Utilize `react-native-gesture-handler` Gesture API for fluid swipe-up reel navigation, double-tap heart particle animations, and interactive bottom sheets.
- **Zero Bridge Overhead:** Ensure the main JS thread remains completely unblocked during user gesture interactions.

---

## 5. Instantaneous Synchronous Persistence: MMKV 4.3+
- **Instantaneous Storage:** Use `react-native-mmkv` for all synchronous key-value storage (session tokens, user preferences, cached feed metadata).
- **Zero Async Delay:** Eliminates the asynchronous bridge latency of legacy AsyncStorage, enabling immediate cold-start hydration without blank splash-screen delays.

---

## 6. Obsidian #09090B Mobile Aesthetics & NativeWind v4
- **Design Parity:** Implement the Obsidian `#09090B` theme using NativeWind v4:
  - Base Background: `#09090B`
  - Elevated Surfaces: `#121215` / `#18181B`
  - Subtle Borders: `border-white/[0.08]`
  - Neon Accents: Emerald (`#10B981`), Cyan (`#06B6D4`), Violet (`#8B5CF6`)
- **Safe Area Insets:** Dynamic handling of notches, dynamic islands, and home indicator bars using `react-native-safe-area-context` (`useSafeAreaInsets`).
- **Touch Ergonomics:** All touchable targets (`TouchableOpacity`, `Pressable`) MUST satisfy a minimum hit box of $48 \times 48\text{px}$ using `hitSlop` or explicit dimensioning.

---

## 7. API Client Synchronization & Resilient Offline Fallback Mocks
- **API Client:** Synchronize `src/config/api.ts` with `thrivo-backend` endpoint paths (e.g., matching `/feed`, `/auth`, `/deals`, `/startups`, `/founders`).
- **Offline Fallback Resilience:** When the local or remote NestJS backend is unreachable, the mobile client must gracefully fall back to typed mock datasets without crashing, throwing unhandled exceptions, or rendering blank screens.

---

## 8. Verification & Quality Gates
Every mobile modification must pass:
1. `npm run typecheck` (`tsc --noEmit`) -> 0 errors.
2. `npm run lint` -> 0 errors and 0 warnings.
3. Clean Metro bundler execution with 0 unhandled module errors.
4. 60FPS fluid scroll verified on reels and discovery feeds.

---

## 9. Mandatory Specialist Reuse Instructions
- All mobile tasks, Expo upgrades, reel player optimizations, and native gesture fixes MUST be assigned to the persistent **Staff React Native & Mobile Systems Architect** (`specialist_mobile_architect`).
- NEVER spawn one-off duplicate mobile workers (e.g., `worker_mobile_2`, `worker_remediation`).
- Preserve working context, component hierarchies, and API mappings in the specialist's assigned directory.
