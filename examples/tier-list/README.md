# Tier List example

Runnable code for the [Create Your Own Tier List In React](https://workshops.hackclub.com/guides/tier-list/) guide.

- `starter/` is where the guide begins. The tier data (`useTierState.ts`) and the move helpers (`helpers.ts`) are ready, and `DataCard`, `Tier` and `App` are left for you to build.
- `final/` is the finished tier list from the end of the guide.

Run either one with:

```sh
npm install
npm run dev
```

Or open it in your browser with StackBlitz:

- [Starter](https://stackblitz.com/github/hackclub/workshops/tree/main/examples/tier-list/starter)
- [Final](https://stackblitz.com/github/hackclub/workshops/tree/main/examples/tier-list/final)

The original jam was written by [KeenanOH](https://github.com/KeenanOH) for Hack Club Jams. Its StackBlitz projects are no longer online, so this code was rebuilt from the guide's own steps. The move helpers return new arrays instead of changing the old ones, so React redraws the list after every drop.
