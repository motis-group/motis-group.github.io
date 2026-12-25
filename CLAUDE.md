motis.group: the commercial site of Stygian Consulting, an independent systems engineering
studio in Melbourne. William Marzella is its founder and principal engineer,
and the only person in it. The site sells competence and delivery: what Stygian
builds, the case studies that show it, and how to start. Personal writing and
worldview belong on a separate personal site.

Voice: "Stygian Consulting" names the studio and "I" does the work. Never "we", because
there is one person. The site is for "businesses that make and move physical
things", worded the same way everywhere, and the line names no company size.
Write the way William would say it to a client: full sentences, contractions, a
person as the subject. No slogans, no line that sums up the paragraph before it.
The `no-ai-slop` skill is the standard.
Headings, the hero and capability names describe the symptom in words the
reader would use on a bad day: retyping, one person remembering, numbers that
don't agree. Technical terms (canonical model, lineage, telemetry, perimeter,
deterministic) belong in body copy, case studies and `/studio/`. The offer
underneath: a read, then a fixed-price build handed over, no retainer.

Claims need proof. `site/work.ts` holds the case studies, anonymised except for Alfab, and a
figure appears only where a source gives it, and an estimate says "about". `SECTORS` lists the sectors that make
or move things, each with a case behind it. Cases from any other sector are linked
under "Other sectors" on `/industries/`. The design check enforces both. A case
where somebody else set the design leaves out `architecture`, and its page then
has no "What I designed" section. Work done as an employee says so. Electricity distribution
is the focus with no delivered engagement, and
`/industries/electricity-distribution/` says so. That page is linked from
`/industries/` and from the footer of every page except home, and home never
mentions it. Agent
evaluation is offered with no client case, and `/capabilities/` says so.

Pages: `/` (hero, the glass manufacturer's case, capabilities, three cases, the
approach, why now, three promises), `/capabilities/` (five capabilities, each
named for its symptom with the technical name beneath, from `site/capabilities.ts`, whether
AI could do the job instead, where a job starts, delivery terms, stack), `/work/` and `/work/<slug>/`
(the business, the problem, what I designed, a before-and-after flow, what I
built, what changed, technical details), `/industries/`, `/studio/` (principal, philosophy,
the ten-stage method, the eight-step diagram, principles), and `/contact/`. `/start/` is a
three-question quiz. Each symptom a visitor can pick leads to one of five
problems (one person knows, two answers, nobody checks, nobody looks after it,
the business outgrew the system), and "just having a look" lists all five. Symptoms and problems live in
`site/leaves.ts`; a new symptom joins an existing problem. `site/LeafProse.tsx`
adds lines that depend on the visitor's answers. `/about/`,
`/projects/` and each `/start/<trigger>/` are redirect stubs.

Next.js static export: `npm ci && npm run build` writes `out/`, and
`.github/workflows/pages.yml` deploys `out/` to GitHub Pages on a push to
`main`. `trailingSlash` keeps every route at `/work/`-style paths. `public/`
holds what is served as-is: favicon, `CNAME`, `.nojekyll`, the Berkeley
Mono font file, and the hero scene models in `public/models/`.

Design: the `document-style` skill's print pages, carried to the web. White
ground, black type, greys, and one red (`--point`) for step numbers, focus and
hover. Headlines are huge, tight and bold, in sentence case, flush left. A page
heading is two to five blunt words, and the copy under it stays small. The home
hero and the case pages carry a full sentence at the smaller `.headline` size. Each page
opens with one close, unframed crop of a public domain painting in black dots, and the full
claim follows in the first line of copy. No boxes, icons, arrows, letter-spaced
labels or motion. Helvetica Neue sets everything where the system has it, and
self-hosted Archivo (`@fontsource-variable`) sets it elsewhere, so check a
headline change in both. `site/Flow.tsx` is the case-study process diagram,
drawn in markup: grey blocks, with the check in black. It stacks vertically on a
phone.

The hero scene is off while `public/images/hero.*` exists. With that file
removed, the scene returns in a dark box of its own, and the rest of this
section and `tests/mesh_check.mjs` apply to it. That check was written for the
scene's earlier full-width dark page and has not been fitted to this layout.
Berkeley Mono and the scene's colours are used only inside `.mesh`. The scene
colours each signal by its class, and the legend under the stage names them:
bone for machine telemetry (PLC, SCADA, RTU and historian tags), steel blue
`--steel` for events and transactions, sand `--sand` for human-entered records,
and pale teal `--teal` for the AI agent. Power lines carry no data and stay bone.
Olive appears only at the fault, and no colour in the scene is red.

The hero figure is a looping three.js scene of how operational data is
collected in one industry, on a stage of its own under the hero text that
spans the content column at every width: sources on the ground, the collection path, the
systems of record, one failure and its recovery. A loop runs 45 seconds: the
build, about twelve seconds of normal operation, the fault, the agent's beats,
the act and its audit line, and the fade. In normal operation a link's `chip`
rides its packets as a value chip with a figure and unit, such as PAYLOAD 226 t
or FEEDER 11 kV; packets of telemetry run more often than events, and events
more often than records. Each scene is a data file in
`site/scenes/` (zones, nodes, links) listed in `site/scenes/index.ts`; mining and electricity
distribution alternate, one per loop. Marker shape encodes role: circle for a
field source, square for an edge device, hexagon for a system of record,
triangle for the reconciled output, double diamond for the agent. Each scene
has an `AI LAYER` zone on the systems side of the grid that holds the agent
and no other node, and that no other node's label reaches into; the agent's read lines and sign edge cross into it from the
systems of record. A scene depicts an industry and names no client, site, vendor or measured figure; its chip values are typical, not measured.

The agent sits in its zone from the build and reads the systems of record:
teal packets run up its read lines. After the fault, each scene's `agent` runs
eight beats, as a depiction and not a live model. The agent's card lists the
eight steps, lights the current one in teal and types its caption from
`agent.say` as DOM text, over the stage's top-right corner on a desktop and
below the stage on a phone. Detect: the read lines light up. Correlate: the
lines to two independent sources (`correlate`) stay lit while the others dim.
Trace: a teal pulse runs back along the existing edges from the output to the
faulted source. Explain: the card types the plain-language finding (`card`).
Recommend: the proposed action. Sign: the named person (`signer`) appears, an
edge runs to them from the agent, and SIGNED shows under their label. Act: the
held and paused flows release, the reroutes draw and the output ring turns
teal, never before SIGNED. Audit: one line records who signed and the result.

The equipment on a node is a sourced open-licence model, not drawn in code. A
node's `glb` lists the files in `public/models/` it places, each with a size,
an offset and a turn. The renderer replaces every source material with its own
bone material and thin edge lines, and a faulted node's model turns olive.
Models load after the canvas starts and do not delay the beats; a file that
fails to load falls back to the procedural `model` of boxes and cylinders on
the same node. Every model file is CC0 or CC-BY 3.0, stripped of textures and
compressed with meshopt; `public/models/CREDITS.txt` names the source and
licence of each, and a new model adds its line there and here. Credits:
`haul-truck` "Dump truck" by jeremy (poly.pizza/m/1BpGYg14QGD, CC-BY 3.0);
`conveyor` "Conveyor Belt" by Sierra Maple (poly.pizza/m/1dFo1i3wR_T, CC-BY
3.0); `lab-equipment` "Blocks Lab Equipment" by Don Carson
(poly.pizza/m/atB26Z6BPd0, CC-BY 3.0); `stockpile` "Soil mount" by apelab
(poly.pizza/m/0ycSG7vDLMm, CC-BY 3.0); `survey-flag` "Flag" by Poly by Google
(poly.pizza/m/0okBVouy3-T, CC-BY 3.0); `line-poles` "Telephone pole" by Poly
by Google (poly.pizza/m/7YIloiV4cAt, CC-BY 3.0); `house` "House" by Poly by
Google (poly.pizza/m/6PGyqELX8M-, CC-BY 3.0). The rest are CC0: Kenney
(`crusher-hopper`, `flotation-tank`, `house-two-storey`), Quaternius (`mill`,
`operator`, `ute`), Poly Haven (`switchgear`, `pole`, `pole-transformer`, the
clipboard in `operator`) and michu (`solar-panel`).

`site/meshScene.ts` renders any scene as a pure
function of the scene and the time in seconds, and `site/Mesh.tsx` loads it and
three.js only in the browser. `?scene=<id>&t=<seconds>` pins one frame, and
the canvas then publishes the projected outline of every label and ring in
`data-layout` and of every zone in `data-zones`. Once every model has loaded or fallen back, the canvas
publishes `data-models`: the files on each node and the nodes that fell back. A node label sits in front of its own marker and runs right from it, or left with `labelSide: 'left'`, which keeps a label beside the `AI LAYER` out of that zone. A link tag sits
beside its link, at the midpoint or at `tagAt`. A value chip is a DOM element
over the canvas that rides its packet only along the longest stretch of its
link where it clears every label and ring, at most four at once. The camera rises until the
scene's grid, the base plane plus every zone, fills the aspect ratio of the stage, so the taller stage on a phone is
seen from higher up. On a stage too narrow for the labels to read, the
renderer enlarges every label and staggers the zone labels.
Reduced motion gets one still frame, and no WebGL gets nothing. The built output requests nothing
from another host: no remote fonts, scripts, images or analytics.

The name and mark sit together in the header and footer (`Wordmark` in
`site/ui.tsx`). `public/images/logo.png` is the same file the printed documents use.
The web address, the email and the GitHub organisation keep the name motis.group.

Images are optional. The paintings live in `paintings/`, and `npm run stipple`
(`tools/stipple.mjs`) redraws each one as fine black dots in `public/images/`,
which is what the site shows. The cards use the smaller drawings in
`public/images/cards/`, because a full-size one shrunk to a card shows a grid. The design check fails on a painting in colour or one
that has not been redrawn. A crowded scene turns to grey in dots, so crop to one
or two strong shapes. `site/Plate.tsx` shows a file
when one with the slot's name exists (`.avif`, `.webp`, `.jpg` or `.png`) and
renders nothing when it does not. Slots: `hero`, `capabilities`, `industries`,
`studio`, `contact` and `work-<slug>`. Each is a detail of a painting whose
painter is long dead, from a Wikimedia Commons file marked public domain. A new
one needs its title, painter and date in `CREDITS`, which prints as its caption.
The painting has to show what the page or the case is about, such as a scale for
weighted grades, and it is cropped to a hand, a face or a tool. Never present a picture as a client's site.

`tests/design_check.py` runs against `out/` after a build and enforces the
route count, the no-remote-assets rule, that every image is a file in
`public/images/`, that every painting carries its title, painter and date, the
quiz, the redirect stubs, that every listed sector has a case, that every case
has a painting and is linked from `/industries/`, that every link to
an anchor lands on one, and where the positioning line, the capabilities, the
sectors and electricity distribution appear. `node tests/mesh_check.mjs` also runs against
`out/`, in Chrome through `playwright-core`: it captures both hero scenes at
eight times into `tests/out/mesh/`, and checks that they draw, that olive appears
only after the fault, that a frame at t=41 still draws and one at t=44.9 has
faded, that in normal operation each signal colour renders and olive does not,
that the legend names the four signal classes, that value chips with units ride
before the fault (at least three at once at 1440, never more than four, clear of
labels, rings and each other at 1440, 1280 and phone widths) and none after it,
saving `normal-<scene>.png`, that the scenes differ, that the stage spans the content column
on a desktop, that no scene pixel falls inside the headline, lede, tags or
actions at desktop, tablet and phone widths, that no width scrolls sideways,
that no label overlaps a ring or another label at 1440, 1280 and phone widths
after the fault and at t=41, with mining's labels, tags, rings and chips held
`CLEAR` (0.14 world units) apart, that each scene's AGENT marker sits inside its
`AI LAYER` zone, in no other zone and with no other marker or other node's label, that a phone shows every node label, that each named flow
shows its tag on the edge between its two labelled nodes (`FLOWS`), with the
meters' LAST GASP only after the fault, that every model file loads with no fallback,
that no request leaves the local server, reduced motion, and the console. It
checks each agent beat on pinned frames: no card or SIGNED before the fault,
the eight steps lit in order each with its own caption, traced edges brighter
than a frame earlier, the card text inside the stage (or below it on a phone)
clear of labels and rings, SIGNED only from the sign beat, the act only after
it, and the audit line only after the act, saving `ai-<scene>-<beat>.png`. It
saves a close-up of every model at t=41 in `models-<scene>.png`. It also saves
the first screen of each scene at 1440 by 900. With `MESH_REF` set to a reference video it also writes one
comparison image per scene.
