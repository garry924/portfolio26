# Portfolio design language

The landing page introduces Girikshit and leads to the work. Keep the portrait and **Explore my work** as its two visual anchors. LinkedIn belongs with the navigation. The invitation to connect becomes prominent in Contact.

## Foundations

| Element | Rule |
| --- | --- |
| Color | Use paper #FAFAF7 for the canvas, #F5F5F0 for raised elements and #E5E5E1 for separators. Use ink #111 for headings and #555 for supporting text. Use white on ink. Reserve lime #CCFF00 for the portrait, punctuation, data, selected states and focus on dark surfaces. |
| Type | Inter, weight 600 for headings, 500 for actions and 400 for prose. Body copy is 16–18 px on desktop. Use the same title size for all project cards. Keep short tags in sentence case. |
| Layout | Center the page in a 1036 px column. Use a 32 px desktop gutter between projects, narrowing to 24 px on tablets. At 800 px and below switch to a single column with 24 px margins. |
| Shape | Use the panel radius for media, contact blocks, galleries and charts. Use the smaller tile radius for nested images. Reserve fully rounded controls for actions and tags. |
| Motion | Let the portrait enter once per page load. Keep transitions brief and respect reduced motion. Preserve the visitor’s position on return from a project. |

## Components

- **Primary action** — Use one filled pill per focal area. Choose ink on paper and white on ink. Use 52 px height on desktop and 50 px on phones.
- **Navigation** — Use plain links for Work, Expertise, Contact and LinkedIn. Underline on hover and provide a visible focus ring for keyboard users.
- **Arrows** — Use the shared CSS mask with `currentColor`. Down scrolls to Work, right moves forward, left returns, and northeast opens a new tab. An arrow always matches the adjacent label.
- **Sections** — Keep Selected work, Expertise and Contact unnumbered with the same divider. Use numbers only for the ordered narrative inside case studies.
- **Projects** — Keep the cover, title, category, one-line description and action row in the same order. Covers and titles open the case study. SettleThat’s individual screens open the gallery. Use “View project” for an external destination and “View case study” for the internal link.
- **Feedback** — Keep likes on the left and project links on the right. Use the same heart, count, pressed state and undo behavior across all six cards.
- **Media** — Use the existing cover until playback begins. Encode card clips in VP9 WebM at 24 fps without audio. Fetch on visibility, pause offscreen and offer manual playback for reduced motion, data saver and slow connections. Keep playback controls separate from the link.
- **Gallery** — Give previous, next and close controls a 44 px target. Show the current screen, position and selected design stage. Keep controls available after an image error.

## Ten usability checks

| Heuristic | What to check |
| --- | --- |
| 1. Visibility of system status | Preview controls reflect loading and playback. The gallery announces the screen position and likes reflect the pressed state. |
| 2. Match with the real world | Use familiar verbs, project names and labels such as “Wireframe” and “Final design”. |
| 3. User control and freedom | Pause a clip, undo a like or press Escape to leave the current layer. Return to the same card. |
| 4. Consistency and standards | Check that identical actions use the same component, spacing, icon direction and focus treatment. |
| 5. Error prevention | Playing a clip must never open its case study. A delayed count response must preserve a recent like. |
| 6. Recognition over recall | Keep covers, project names, categories and gallery labels visible where decisions happen. |
| 7. Flexibility and efficiency | Support keyboard navigation, arrow keys, direct project URLs and a skip link alongside touch controls. |
| 8. Aesthetic and minimalist design | Give the opening screen one filled action. Keep decorative numbering and competing accents out of the homepage. |
| 9. Error recovery | Block a preview or gallery image. Check for a visible retry action and a usable path back to the work. |
| 10. Help and documentation | Show keyboard hints in the gallery and explain the three design stages beside Gaurdian’s comparison. |
