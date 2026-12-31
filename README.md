## Live Website

[Beyond the Code — View Portfolio](https://judene-portfolio.vercel.app/)

The portfolio is deployed on Vercel, with GitHub integration,
automated quality checks and HTTPS.
# Beyond the Code · Judene Brown

Beyond the Code is my personal portfolio and an opportunity to bring together things I enjoy: technology, design, creativity and understanding how people interact with digital experiences.

When I started, I did not have every detail figured out. I knew I wanted a character that represented me, and I wanted to experiment with what a website could feel like beyond a traditional layout. I kept asking myself why I liked certain designs, how they worked and whether I could incorporate those ideas into something of my own.

## Why my character breathes

I play a lot of PUBG. When I’m waiting in the lobby, my character is standing there doing almost nothing. Watch for a few seconds, though, and you’ll see their shoulders rise and fall. I’ve noticed the same detail in Apex Legends and Fortnite. Even while I’m doing nothing, the character feels present.

That was the feeling I wanted when someone landed on my portfolio.

I knew early on that I wanted a character. I went back and forth between a 2D animation and a 3D version of myself. What drew me to 3D was the possibility of having her reach into the page. I could imagine her standing beside my name, breathing quietly, then lifting the page with both hands as someone scrolled to see my work.

That gave me two very different movements to design. The breathing should be subtle enough that you might only notice it on a second look. The page lift needs to be obvious enough that you understand your scrolling is driving it.

## How I designed the first screen

### A gradient I first learned to make in college

I learned about CSS gradients in my first-year Introduction to Web Development course. When I came back to them for this portfolio, I had a more specific question. How could I make the colour look as though someone had airbrushed it onto the page?

I used Pinterest to explore colour combinations and settled on deep navy and plum around the edges, with berry and warm coral behind the character. I wanted a matte finish, with the colours fading gradually into one another. The darker edges give the cream lettering room to stand out, while the warmth behind the portrait draws your eye towards it.

I set my first name in upright type and my last name in italics. I liked how much movement that gave the composition even when the character was completely still.

### What changed between the two navigation designs

I looked through navigation examples on Instagram, including liquid-glass navigation demonstrations. I also used W3Schools and other web design resources to explore how navigation patterns work. As I compared designs, I kept coming back to the person visiting my site. If they came to see a project or get in touch, how quickly could they find their way there?

In one version, a dark bar stretched across the entire screen. **Work** and **Connect** had the same visual weight as every other link. I experimented with rounded glass treatments and stronger contact-link accents, then simplified the navigation when it began to compete with the hero.

The glass effect also gave me a way to use two different finishes together. The background stays soft and matte. The navigation lets some of the colour underneath show through without competing with the character. I used transparency and blur in CSS to get that effect.

## From idea to implementation

The following diagrams reconstruct my design reasoning from the development process. They are not presented as original research artifacts or evidence of formal user interviews.

### Design thought process

```mermaid
flowchart TD
    A[Personal portfolio with a recognizable identity] --> B{2D animation or 3D character?}
    B --> C[2D: simpler rendering]
    B --> D[3D: spatial interaction and expressive movement]
    D --> E[Choose 3D and prototype]
    A --> F[Pinterest: colour inspiration]
    A --> G[Instagram and web design resources: navigation]
    A --> H[First-year CSS coursework: gradients]
    A --> I[Game lobbies: idle breathing]
    F --> J[Matte airbrushed visual identity]
    H --> J
    G --> K[Minimal glass navigation]
    I --> E
    E --> L[Scroll-driven paper lift]
    J --> M[Integrate and evaluate]
    K --> M
    L --> M
    M --> N[Accessibility, performance and privacy review]
    N --> O{Does it support the visitor?}
    O -->|Needs refinement| M
    O -->|Acceptable| P[Release candidate]
```

### User characteristics and needs

I thought about how different people might experience the same website. Someone might be curious about a project, while someone else might simply enjoy exploring the design. I also wanted to consider people who use different devices or interact with websites differently. These are design assumptions, not findings from formal user research.

| User characteristic | Need | My design response |
|---|---|---|
| Curious visitor | Discover the story at their own pace | Clear sections and optional animated transitions |
| Person interested in software | Understand the projects and experiments | Project descriptions and available source links |
| Person interested in design | Explore the visual experience | Expressive typography, colour and character movement |
| Mobile visitor | Read and navigate comfortably | Responsive layout and simplified motion |
| Keyboard user | Navigate without a mouse | Semantic links, visible focus and skip navigation |
| Motion-sensitive visitor | Avoid unnecessary movement | Reduced-motion support and alternative presentation |
| Visitor on a limited device or connection | Access content without expensive rendering | Optimized assets, lazy loading and fallback content |

### User interaction / use-case diagram

```mermaid
flowchart LR
    V[Website visitor] --> H((View introduction))
    V --> W((Explore projects))
    V --> X((Explore journey and education))
    V --> G((Explore code and experiments))
    V --> C((Connect))
    V --> N((Navigate directly))
    H --> M{Motion appropriate?}
    M -->|Yes| I((Interact with character))
    M -->|No| S((Continue without animation))
    I --> W
    S --> W
```

### Character behaviour diagram

```mermaid
stateDiagram-v2
    [*] --> Loading
    Loading --> StaticPortrait: Reduced motion or WebGL unavailable
    Loading --> Idle: Interactive scene ready
    Idle --> Idle: Breathing and supported pointer interaction
    Idle --> Grip: Scroll down on supported viewport
    Grip --> Lift: Continue scrolling
    Lift --> Content: Transition completes
    Content --> Lift: Scroll back
    Lift --> Grip: Reverse transition
    Grip --> Idle: Return to introduction
    Idle --> StaticPortrait: Rendering unavailable
    StaticPortrait --> Content: Normal scrolling
```

This diagram describes the intended interaction, not a guarantee that every animation frame is free of visual defects. The character is an enhancement; access to content must never depend on it.

## Requirements

Functional requirements describe what the portfolio must do. Non-functional requirements describe how well it should do those things. I use these as acceptance criteria for development and review.

### Functional requirements

| ID | Requirement | Acceptance criterion |
|---|---|---|
| FR-01 | Navigate between portfolio sections | Each navigation link reaches its intended section |
| FR-02 | Present experience, education and skills | Information is readable and available without 3D rendering |
| FR-03 | Present selected projects | Visitors can identify each project and its development status |
| FR-04 | Explore coursework and experiments | Available repository links lead to the intended resources |
| FR-05 | Render the character | A supported browser displays the character or a usable fallback |
| FR-06 | Animate idle behaviour | Breathing appears natural and does not interfere with navigation |
| FR-07 | Synchronize the page lift | Supported scrolling drives both hands and the page upward; reverse scrolling reverses the transition |
| FR-08 | Respect reduced motion | Essential content remains reachable without the animated transition |
| FR-09 | Support mobile navigation | Menu opens, closes and remains keyboard accessible |
| FR-10 | Provide professional contact links | Visitors can reach the intended external professional profiles |

### Non-functional requirements

| ID | Quality attribute | Acceptance target |
|---|---|---|
| NFR-01 | Accessibility | Target WCAG 2.2 AA; combine automated checks with manual keyboard, contrast and assistive-technology review |
| NFR-02 | Responsiveness | Test at 320, 768, 1024 and 1440 CSS pixels; no unintended horizontal overflow |
| NFR-03 | Performance | Lazy-load 3D assets; target LCP <= 2.5 s, INP <= 200 ms and CLS <= 0.1 at the 75th percentile when field data is available |
| NFR-04 | Reliability | Content remains available if WebGL or model loading fails |
| NFR-05 | Maintainability | Separate data, presentation and rendering; lint, tests and production build pass before release |
| NFR-06 | Security | No private credentials in client assets; review dependencies and deployment security before publication |
| NFR-07 | Privacy | Minimize collection; exclude student identifiers, private contact details and original personal source assets |
| NFR-08 | Compatibility | Verify current desktop and mobile browsers; document unsupported effects |
| NFR-09 | Usability | Core content reachable directly from navigation without completing animation |

These are requirements and proposed measurable targets, not claims of completed certification or measured production performance.

### High-level architecture

```mermaid
flowchart TD
    U[Visitor browser] --> R[React interface]
    R --> D[Portfolio content and data]
    R --> N[Navigation and accessibility]
    R --> Q{3D supported and appropriate?}
    Q -->|Yes| T[Lazy-loaded Three.js scene]
    Q -->|No| P[Static portrait]
    T --> M[Optimized character asset]
    T --> S[Idle and scroll animation]
    S --> H[HTML page transition]
    R --> L[External professional links]
```

## How the page lift works

The most interesting engineering problem was getting a 3D character to hold the edge of a web page. The hands move in a 3D scene, while the page is a regular HTML element. If their positions drift apart, the character looks like she’s reaching for something that isn’t there.

1. [ScrollGesture.tsx](src/components/three/ScrollGesture.tsx) uses scroll progress to control the gesture. Scrolling back reverses the motion.
2. The code converts the hands’ positions into coordinates on the screen so the paper edge can follow both hands as they move.
3. [PaperGripOcclusion.ts](src/components/three/PaperGripOcclusion.ts) controls which parts of the character appear in front of the sheet. The fingers need to overlap the edge while the paper covers the body.

React and TypeScript handle the interface. Three.js, React Three Fiber and Drei handle the 3D scene. Vite serves the development site and builds the production files.

## Tools and technologies I used

I did not want to choose a technology just because it was popular. I started with the experience I wanted to create and worked backwards to find tools that could help me achieve it. Some were familiar from school, while others introduced me to concepts I had not worked with before.

| Tool or resource | How I used it |
|---|---|
| Pinterest | Explored colour palettes, gradients and visual inspiration |
| Instagram | Researched navigation styles and glass-inspired interfaces |
| W3Schools and online UI/UX resources | Reviewed web design patterns, CSS and usability concepts |
| PUBG, Apex Legends and Fortnite | Inspiration for natural idle character behaviour |
| Meshy | Generated and prepared the initial 3D character asset |
| AI-assisted development tools | Explored implementation options, debugged issues and iterated on prototypes |
| Visual Studio Code | Edited and organized the application |
| Git and GitHub | Tracked changes and maintained a development history |
| Node.js and npm | Managed the development environment and dependencies |
| React | Organized the interface into reusable components |
| TypeScript | Defined types and caught certain errors during development |
| HTML and CSS | Structured content, created gradients, responsive layouts and glass effects |
| Vite | Ran the local development server and built production assets |
| Three.js | Rendered the character and controlled skeletal movement |
| React Three Fiber | Connected the 3D scene to React's component model |
| React Three Drei | Supported model loading and scene utilities |
| glTF / GLB | Delivered the character geometry, textures and animation data |
| Vitest and React Testing Library | Checked application and component behaviour |
| Playwright and axe-core | Tested browser interactions and automatically detectable accessibility issues |
| ESLint | Checked code quality and consistency |
| Mermaid | Documented design reasoning, user interactions and architecture |

### Why these technologies fit the idea

React gave me a way to separate the portfolio content from the character and its interactions. TypeScript helped me work with the different kinds of data involved in the scene, particularly when dealing with animation and browser events. Three.js gave me the spatial control that made the 3D direction interesting in the first place. React Three Fiber allowed me to integrate that scene into the same application rather than treating it as an unrelated experience.

I also wanted to make use of what I had already learned. The airbrushed background is primarily CSS, rather than another expensive 3D effect. That decision let me concentrate the rendering work on the character itself.

### How I worked through problems

```mermaid
flowchart TD
    A[Observe a visual or usability issue] --> B[Understand the cause]
    B --> C[Research and compare approaches]
    C --> D[Implement a small change]
    D --> E[Test visually and technically]
    E --> F{Does it improve the experience?}
    F -->|No| B
    F -->|Yes| G[Review and commit the change]
```

One thing I learned was that code can compile successfully and still produce an experience that feels wrong. A shoulder can move unnaturally, a hand can appear detached from the page, or a navigation effect can distract from the content. I had to look at the result as both a developer and a person using the website. Sometimes the better decision was to remove an effect rather than make it more complicated.

## Accessibility and performance

While researching Canadian web accessibility guidance, I kept thinking about the part of the site I’d spent the most time designing. What happens if someone wants to skip the animation altogether?

- A **Skip to main content** link lets keyboard users bypass the navigation.
- Visitors who prefer reduced motion or whose browsers can’t display WebGL see a still portrait.
- The two-handed page lift is intended for sufficiently large viewports. Smaller screens keep ordinary scrolling so the gesture doesn’t crowd the content.
- The site loads the 3D code separately so the initial page doesn’t have to wait for the entire scene.

The [accessibility tests](tests/e2e/accessibility.spec.ts) use Playwright and axe to check for common issues. I also have a manual review checklist because automated checks alone can’t establish accessibility or legal compliance.

### Manual review checklist

- [ ] Use only the keyboard to skip the header, reach Work and open Connect. Check that focus stays visible.
- [ ] Turn on reduced motion, reload and confirm that all projects remain reachable.
- [ ] Check the navigation text against both the lightest and darkest parts of the gradient as the page scrolls.
- [ ] Scroll slowly in both directions and check that the paper stays aligned with the fingers.
- [ ] Zoom to 200% and check that labels and project links remain readable and usable.

## Security, privacy and Canadian accessibility considerations

I considered Ontario's Accessibility for Ontarians with Disabilities Act (AODA), the Accessible Canada Act and WCAG guidance. Their legal applicability depends on the organization and circumstances; this personal project does not claim statutory compliance. WCAG 2.2 AA is my engineering target, not a certification.

The portfolio is intended as a client-side informational site without a custom login, payment system or contact form. This limits unnecessary data collection and reduces complexity. Public browser assets are inherently retrievable, so the original model, source photographs and private development materials should remain private. A copyright notice cannot prevent copying.

Before publication I intend to review tracked files and Git history for secrets and personal identifiers, enable account protections, check dependencies and verify HTTPS and appropriate deployment security headers. These are release checks, not a claim that the current deployment has been audited. Any future analytics, forms or backend features would require a fresh privacy and security review, including applicable Canadian privacy obligations.

Reference material: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Ontario web accessibility guidance](https://www.ontario.ca/page/how-make-websites-accessible), [Accessible Canada Act](https://laws-lois.justice.gc.ca/eng/acts/A-0.6/), and [OWASP](https://owasp.org/).

## Run locally

With Node.js and npm installed, open a terminal in the project root and run the following commands.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. To check a production build, run `npm run build` followed by `npm run preview`.

### Development checks

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with ESLint |
| `npm run test` | Run the Vitest suite once |
| `npm run test:watch` | Rerun tests as files change |
| `npm run build` | Check TypeScript and create the production build |
| `npx playwright install` | Install browser binaries before the first browser test run |
| `npm run test:e2e` | Run browser tests, including accessibility checks |

## What I took away

What I enjoyed about this project was seeing how things I had encountered in completely different parts of my life could come together. A gradient from my first year of college, colours I found on Pinterest, navigation ideas from Instagram and something as small as a character breathing in a PUBG lobby all became part of the same website.

It also reminded me that creating something is not just about getting the code to work. It is about understanding why I made a decision, being willing to change it when it does not work and considering the person experiencing the result. That is what *Beyond the Code* means to me.

[Judene Brown on GitHub](https://github.com/Judene-pk)
## Production Performance Audit

Following the initial production deployment, I evaluated the
portfolio using Google PageSpeed Insights to understand how
the application performs under simulated browsing conditions.

### Lighthouse Results — Mobile

| Category | Score |
|---|---:|
| Performance | 70/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

### Performance Metrics

| Metric | Mobile | Desktop |
|---|---:|---:|
| First Contentful Paint | 0.9 s | 0.3 s |
| Largest Contentful Paint | 1.9 s | 0.6 s |
| Cumulative Layout Shift | 0.004 | 0.006 |
| Total Blocking Time | 4,360 ms | 25,350 ms |

Although the initial loading speed and visual stability were
strong, the audit identified main-thread blocking as an area
for further investigation.

My next performance objective is to improve rendering efficiency
while preserving the interactive 3D experience.

These results represent a point-in-time simulated audit rather
than guaranteed performance across every device.

## Ownership and development resources

I used technical documentation, open-source libraries, 3D asset-generation and AI-assisted development tools to support implementation and debugging. My role included defining the creative direction, evaluating alternatives, integrating features and reviewing the results. Third-party assets remain subject to their respective licences. Original personal branding and likeness are not offered for unrestricted reuse. Please report potential security issues privately rather than publishing sensitive details in an issue.
