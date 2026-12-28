# The About page

`apps/site/src/pages/about.astro` is the model for the About pages on the GMT
and worktree docs. They keep the same sections, order and wording, and change
only the project list.

## The header heart

The heart in the header opens `/about/` in the same tab. It comes first of the
header icons: the heart, GitHub, Discord, then the Settings gear. Its label and
tooltip are "About and sponsor", and it carries `aria-current="page"` on the
About page itself. It no longer goes to Open Collective; `.github/FUNDING.yml` still
does, for GitHub's Sponsor button. The NorthGuild wordmark beside the logo
links back to `/` and carries `aria-current="page"` on the home page.

## Moving between home and About

The two pages move in place (Astro's `ClientRouter`, `Base.astro`). The
header, the sky and Huginn stay as they are. The page's content, project cards
included, draws out the way it came in, its aurora entrance played backwards,
then the next page's content draws in by the same entrance. The links to the
docs, on the project cards and in the sky panel, load them in the same tab. Every other link opens in a new tab
(`ExternalLink.astro`), and tells screen readers so.

The About page draws the other of the two sky sites (`skyPair`), so the sky
cross-fades from one site to the other over 1.6 seconds while Huginn flies on.
The worker does that fade itself (`aurora.worker.ts`): the browser's page
transition does not capture a canvas a worker draws. The site kept in the browser is always
the home page's, so switching the site on either page also switches the other.

## Sections, in order

1. **About NorthGuild** (the page title), then one line: "NorthGuild builds
   open-source tools for developers."
2. **Who we are**: one card per owner, side by side, narrowing to one column.
   Each card has the GitHub avatar, the display name and location from the
   GitHub profile, and the @login linked to the profile:
   - Craig of House Curtis, Espoo, Finland, `craig-o-curtis`
   - Baldur Páll Hólmgeirsson, Ísafjörður, Iceland, `baldurpan`

   The page is built with each location as the profile had it then, and the
   browser swaps in the profile's current one, so a change on GitHub shows
   without a deploy. If GitHub does not answer, the built one stays; a
   profile with no location hides the line.

   The owners are equal partners, so neither is always first. The owner
   whose pull request was merged most recently, in northguild.dev, GMT or
   worktree, leads; pull requests by anyone else do not count. The browser
   asks GitHub's API for each repo's recent closed pull requests
   (`src/scripts/owner-order.ts`), because the site only rebuilds when its own
   repo changes, so an order fixed at build time would go stale. Before the
   first paint the cards are shuffled, and that random order stays until
   GitHub answers, or if it never does (offline, rate limit). GitHub's
   replies are kept for the session.

   The avatar loads from `https://github.com/<login>.png?size=192`, so a new
   photo shows without a deploy. No copy is committed.
3. **Sponsor us**: one card. The text reads: "The best way to support our work
   is to sponsor us on Open Collective. Every sponsorship goes through Open
   Source Europe, our fiscal host, and is shown in public on our Open
   Collective page." Below it, a button: "Sponsor NorthGuild on Open
   Collective", linking to https://opencollective.com/northguild. Beside the
   text, Open Source Europe's logo, linking to https://www.opensourceeurope.org/.
4. **Other ways to help**: three cards side by side, narrowing to one column.
   - **Star us on GitHub**: stars are how people find a project on GitHub, and
     with agents doing much of the browsing fewer people visit a repo and star
     it. One button per project, "Star GMT" and "Star worktree", to its repo.
   - **Tell a friend**: "Share NorthGuild" opens the device's share sheet for
     `https://northguild.dev/`, or copies the link where there is none and
     says "Link copied".
   - **Join our Discord**: "Join the Discord", the same invite as the
     header's (`src/data/links.ts`).
5. **Our projects**: the other NorthGuild sites. Here that is GMT and
   worktree, from `src/data/projects.ts`. On the GMT and worktree docs, the
   list is northguild.dev first, then the other project.

## No `sponsor` in names

No class, id or other attribute a stylesheet can select by, heading anchors
included, contains the word `sponsor`. Ad blockers hide elements named that
way, so visitors with one would see no way to sponsor us. The sponsor section
is `support` (`#support`, `.support`, `.support-text`). The words people read,
and the header heart's `aria-label` and tooltip, stay as they are.

## Open Source Europe's logo

`public/brand/ose-logo-white.svg` is the white main logo from
https://www.opensourceeurope.org/brand/, unchanged. Their guidelines: white on
dark backgrounds, no stretching, cropping, recolouring or effects, and clear
space around it at least as wide as one dot. Questions go to
home@opensourceeurope.org.
