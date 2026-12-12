LAST LIGHT — THREE.JS PORTFOLIO

Open index.html in a modern browser. Three.js is bundled in vendor/, so no install, build, CDN connection, or server is needed for the 3D world. Google Fonts are optional and have system fallbacks.

CONTROLS
W / Up: accelerate. S / Down: brake and reverse.
A / Left and D / Right: steer.
Click / tap the ground: ride to that position.
Drag the scene: orbit the follow camera. Mouse wheel: zoom.
E: open a nearby landmark. Enter: open the nearest portfolio section.
Touch controls are shown at the bottom. Reset camera restores the default view.
Use Destinations to reach any content immediately. Escape closes panels.

WORLD
Actual Three.js WebGL perspective rendering, original procedural motorcycle and rider, animated assembly parts, follow camera, smooth acceleration, steering and bike lean, collision boundaries, garage, pit lane, training cones, checkpoint posters, finish arch, trophy station, cafe, lake, bridge, trees, mountains, moving clouds, flags, collectible, minimap, opt-in engine audio, reduced motion, and lower performance settings.

CUSTOMIZE
Edit content.js for all personal content. Put project images and a real resume alongside index.html and reference their relative paths in content.js. All current personal content is explicitly placeholder content. The placeholder resume downloads as text until a real resumeUrl is supplied.

VERIFICATION
JavaScript syntax checks passed. A scene initialization and movement check using real Three.js geometry with a mocked renderer passed: 723 meshes, perspective camera, finite transforms, driving, performance toggle, assembly states. Browser visual and GPU rendering verification could not run because the browser preview tool failed to initialize.

THIRD PARTY
Three.js 0.160.1, MIT license. See vendor/THREE-LICENSE.txt. This pinned classic browser build allows direct local-file opening.

VISUAL & ANIMATION UPDATE
Sunset sky and long shadows; procedural road and ground textures; metallic engine fins, exhaust, brake discs, mirrors, sculpted painted tank, smoother helmet, front fender; suspension bounce, rider posture, swaying trees, flock of birds, water ripples, roadside lamps, pooled exhaust and riding dust. Reduced motion freezes scenery animation; low performance hides grass, birds, and particles. All assets are generated locally, without remote model downloads.

TWO PORTFOLIO VIEWS
Open index.html to choose The Adventure (adventure.html) or The Paddock (simple.html).
The Paddock is a lightweight, original motorcycle-racing-inspired design. It does not use official MotoGP logos or imply affiliation. It needs no WebGL and includes direct sections for about, projects, skills, experience, contact, and resume.
Both views use content.js. Complete Portfolio-Information-Template.txt and use those details to replace the placeholders. Optional fields and file paths are documented in content.js.

CIRCUIT EXPERIENCE UPDATE
The Adventure is now an original MotoGP-inspired circuit with asphalt, red/white curbs, runoff, barriers, grandstands, start gantry, pit lane, team garages and a lap timer. This is an independent portfolio, with no official branding or affiliation.

WASD / arrow keys: accelerate/reverse and steer, or walk/turn on foot.
F / Get off bike: stop before dismounting. Return within 3 meters to mount.
C / Customize: stop your motorcycle in the red BIKE SETUP garage. Change fairing color, wheels, number and livery. Settings save in this browser when storage is available.
Click the ground to move; drag to orbit; scroll to zoom. Touch controls work in riding and walking modes.
Circuit map / Visit next zone: travel directly to a portfolio zone. This is a travel shortcut rather than simulated driving.
Portfolio panels open automatically when entering the six mint-colored rings in the paddock. Closing a panel pauses its trigger until you leave the zone. Resume preview/download stays inside the Team Office zone.
Lap timing: cross the start line in the forward direction to begin a valid lap. Complete a forward circuit on the asphalt; cutting through the paddock or grass invalidates the lap. The next start-line crossing resets the attempt. This is a portfolio exploration experience, not a competitive physics simulator.
The Paddock view is unchanged.

Verification: node --check app.js; node --check world.js; node tests/circuit.cjs.
The smoke test uses real Three.js geometry with mocked DOM/renderer. It checks assembly states, finite transforms, mount proximity, walking, pit customization, saved settings, six zone triggers, re-entry, and performance/motion modes. Browser preview could not connect in this environment; actual GPU rendering and visual layout remain unverified.

REACT PORTFOLIO HOMEPAGE
The new homepage uses React, JavaScript, HTML and CSS with Vite.
Run npm install, then npm run dev. Open the local address printed by Vite.
Run npm run build for a deployable dist folder. npm run preview previews it.
The build includes the original 3D adventure, simple portfolio, resume and images.
The original view chooser is preserved at ride.html.
Edit src/main.jsx and src/portfolio.css for the new homepage, and content.js for shared personal information.
The homepage lists the supplied frontend, backend, database and developer tools.
No database or backend service is required for this portfolio. Contact opens the visitor's email app.
