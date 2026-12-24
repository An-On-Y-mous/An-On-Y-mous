# How this page works

The [README](../README.md) in the main folder is the page on my GitHub profile. It is not written by hand: a small TypeScript script draws the pictures and writes the page from the same facts. It needs Node 24 or newer and no packages.

## Change something

| To change                          | Edit                                                                                                      |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------- |
| The role, the links or the project | [profile.constant.ts](../src/constants/profile.constant.ts)                                               |
| The tech stack                     | [stack.constant.ts](../src/constants/stack.constant.ts)                                                   |
| The colours                        | [theme.constant.ts](../src/constants/theme.constant.ts), only the four at the top                         |
| The chess game                     | [game.constant.ts](../src/chess/game.constant.ts). An impossible move stops the script                    |
| The big name                       | `PROFILE.name`, and any new letter in [letters.constant.ts](../src/pictures/wordmark/letters.constant.ts) |

Then draw the page again and commit the result:

```bash
pnpm draw
```

A pull request fails its check when the committed pictures do not match the code.

## The contribution trail

The snake is drawn again every morning by [pictures.yml](../.github/workflows/pictures.yml), and after every merge into `dev`. The picture is saved on the `output` branch, so `dev` keeps a readable history. If GitHub sends something unexpected, the run fails and the last picture stays online.

To run it by hand, open **Actions → Pictures → Run workflow**.

To draw it on your own computer:

```bash
mkdir -p data
gh api graphql -f login=An-On-Y-mous -F query=@src/contributions/contributions.graphql > data/contributions.json
pnpm draw:daily
```

The result is in `data/daily`, which is never committed.

## Good to know

- GitHub shows the pictures as images, so there are no scripts or outside files inside them. All movement is CSS.
- Visitors who turned motion off get a still version of each picture.
- Every picture exists twice, for wide screens and for phones, because GitHub shrinks a wide one until it is unreadable.
- Only a whole picture can be a link, so each button is its own picture.
