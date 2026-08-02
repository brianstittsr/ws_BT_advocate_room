# AI video clip production guide

The application automatically looks for four looping clips in `media/`. If a clip is absent, it uses the built-in illustrated fallback. Generate each clip at 16:9, 1920×1080, 8–12 seconds, 24 or 30 fps, without dialogue, captions, logos, or watermarks.

Keep the same two performers, wardrobe, hallway, lens language, and color grade across all four clips. Use fictional adults; do not model a real patient without written consent. Human review is required before presentation.

## Shared visual direction

Naturalistic cinematic drama with a gentle illustrated-storybook softness. A Black woman caregiver in her late 40s wearing a muted rust cardigan carries a brown canvas shoulder bag. Her older loved one, a Black woman in her 70s wearing a soft sage coat, is tired but calm. Quiet hospital hallway at dusk, warm practical lights, muted teal and amber palette, subtle film grain, restrained acting, slow camera movement, emotionally safe, no visible medical crisis.

## `the-pause.mp4`

Wide-to-medium slow push-in. The caregiver stops alone for one breath in a dim hallway, holding the bag strap tighter. Her shoulders are tense, then lower slightly. The loved one is softly out of focus farther down the corridor. End on a still, contemplative composition that can loop cleanly.

## `the-look.mp4`

Over-the-shoulder medium shot. The caregiver looks toward her seated loved one. Love, fatigue, and tenderness coexist in her expression. The loved one looks up with a quiet question. No spoken dialogue and no exaggerated sadness. Warm light subtly grows when their eyes meet. Clean loop.

## `the-weight.mp4`

Medium profile shot near a nurses’ station. An out-of-focus clinician gestures toward discharge papers while the caregiver absorbs responsibility. Her shoulders drop and she studies the page; then she looks up as if preparing to ask a question. Keep staff anonymous and background details illegible. Clean loop.

## `the-quiet-walk.mp4`

Rear three-quarter tracking shot. Caregiver and loved one walk slowly down the warm hallway side by side. The caregiver adjusts pace to stay close; their hands briefly touch. The end of the corridor is softly lit, hopeful but not sentimental. Clean loop.

## Consequence variants for a funded build

For each choice, generate a 4–6 second reaction insert using the same seed/reference performers. Name clips `scene-01-choice-01.mp4`, etc. The game data in `game.js` can then add a `consequenceVideo` property to each choice and swap the source immediately after selection.
