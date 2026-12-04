# Design 01

## Role

This chat is **Phase 1**: the few things that actually move into today's Home Assistant. It tests them on `~/Desktop/home-assistant-frontend`.

- **Rules:** this repo is the one rulebook: every size, space, corner and colour Home Assistant will get. The rules are built and written here only (README.md "Sizes" and "What changes (was → now)", `src/rules.ts`). The rule text on the Figma Rules page (file x8JDtN3JgZ6eYE7vFS7dRj) is a mirror of Design 01, not a rulebook. This chat owns the rules; no other chat sets them.
- **When a rule changes:** tell the HomeCore · Hub (`~/Desktop/homecore-hub`, see its `ROLES.md`) what changed, every time. The hub passes it to the demo.
- **Who to talk to:** the HomeCore · Hub only, not the demo, Labs or HomeCore card chats. Don't change their repos. If something here is for another chat, tell the hub, and the hub asks Matt.
- **Push or release** only when Matt says so.
