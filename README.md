# WHO HOLDS THE SKY — a memento terrae

A web artwork by **Amelia Winger-Bearskin**. Live at
[studioamelia.com/holds-the-sky](https://www.studioamelia.com/holds-the-sky). Work in progress.

A *vanitas* is a still life painted to make you pause, a *memento mori*: "remember you will die."
This work makes a new type, a **memento terrae**: "remember the land," a way to pause in your day.

You choose a place. Seven words (Water, Rock, Dawn and others, drawn from 19) are pinned to its
topography, each with a meaning. You move them to where they live in your life, and the world's
open museum and library collections answer each one with a painting, photograph or recording.
You keep a postcard.

## Open collections it draws on
The Met · Cleveland Museum of Art · Smithsonian · Rijksmuseum · Library of Congress ·
Wellcome Collection · Harvard Art Museums · Biodiversity Heritage Library · NASA Images ·
Internet Archive · Europeana

Thank you to every one of them for opening their collections to the public.

## Care rules
The work leaves out images of war, recruitment and patriotism; medical and anatomical images
and shocking images of death (death as depicted in art, like a vanitas skull, is welcome);
and ethnographic material, ceremonial and burial objects and human remains. Indigenous
collections would join only through partnership (TK Labels, Mukurtu).

## How it runs
The live page on studioamelia.com loads `app/loader.js`, which loads `app/app.js` from GitHub Pages. Updates pushed here go live within about a minute. The API keys stay in the Squarespace page (`window.WW_KEYS`), not in this repo.

`index.html` is the same artwork as a single self-contained page. Some collections need a free API key;
replace the `YOUR_…_KEY` placeholders with your own (api.data.gov, Harvard Art Museums,
Biodiversity Heritage Library, Europeana).

## Rights
© 2026 Amelia Winger-Bearskin. All rights reserved. See [LICENSE](LICENSE).
The code is public to read and learn from, not to copy or re-exhibit.
Concept notes: [docs/concept.md](docs/concept.md).
