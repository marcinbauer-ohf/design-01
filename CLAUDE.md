# Design 01

## Role

This chat is **Phase 1**: the few things that actually move into today's Home Assistant. It tests them on `~/Desktop/home-assistant-frontend`.

- **Rules:** this chat owns the one rulebook: every size, space, corner and colour Home Assistant will get. They're built here (README.md "Sizes" and "What changes (was → now)", `src/rules.ts`), written in `~/Desktop/homecore-labs/docs/homecore-rules.md` and mirrored in the rule text on the Figma Rules page (file x8JDtN3JgZ6eYE7vFS7dRj). A rule change goes to all three together. No other chat sets the rules.
- **When a rule changes:** tell the HomeCore · Hub (`~/Desktop/homecore-hub`, see its `ROLES.md`) what changed, every time. The hub passes it to the demo.
- **Who to talk to:** the HomeCore · Hub only, not the demo, Labs or HomeCore card chats. Don't change their repos. If something here is for another chat, tell the hub, and the hub asks Matt.
- **Push or release** only when Matt says so.
