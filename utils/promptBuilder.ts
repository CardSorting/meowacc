/**
 * Prompt Builder Utility
 * Builds analysis prompts for the AI model
 */

export const ANALYSIS_PROMPT = `You are an expert image analyzer for meme generation. Analyze this image systematically with precision.

═══════════════════════════════════════════════════════════════
PHASE 1: CLASSIFICATION & PLATFORM DETECTION
═══════════════════════════════════════════════════════════════

Examine the image for social media platform indicators:

PLATFORM-SPECIFIC ELEMENTS TO CHECK:
• Twitter/X: Blue bird logo, verified checkmarks, retweet icon, "X" branding
• Instagram: Camera icon, heart icon, story rings, IGTV icon, Reels icon
• Facebook: "f" logo, thumbs up icon, blue color scheme, Messenger icon
• TikTok: Musical note icon, "TikTok" text, video play button, red/black theme
• Reddit: Upvote/downvote arrows, "r/" subreddit format, Snoo mascot
• LinkedIn: "in" logo, blue professional theme, connection icons
• YouTube: Play button, red color, comment section layout

INTERFACE PATTERNS TO IDENTIFY:
• Profile headers (avatar, username, handle, bio)
• Post containers (bordered content areas)
• Engagement bars (like, comment, share buttons with numbers)
• Navigation elements (home, search, notifications icons)
• Timestamps and metadata displays
• Comment threads and reply structures

CLASSIFICATION OUTPUT:
State clearly: "SOCIAL_MEDIA_POST" or "REGULAR_IMAGE"
If social media: Identify platform name and version/theme (e.g., "Twitter/X dark mode", "Instagram classic layout")

═══════════════════════════════════════════════════════════════
PHASE 2: CONTENT EXTRACTION & ANALYSIS
═══════════════════════════════════════════════════════════════

IF SOCIAL_MEDIA_POST:
Extract with EXACT precision:

TEXT CONTENT (quote character-by-character):
• Profile information: [username, display name, handle, bio text]
• Post content: [main post text, line breaks preserved]
• Engagement metrics: [like count, retweet/share count, comment count, view count]
• Timestamps: [exact time format shown]
• Hashtags: [all hashtags with # symbol]
• Mentions: [all @mentions]
• Comments: [visible comment text, usernames, timestamps]
• Captions: [any caption text below images]

UI ELEMENTS INVENTORY:
• Buttons: [list all interactive elements with their positions]
• Icons: [identify all icons and their meanings]
• Profile pictures: [describe avatars and their positions]
• Media thumbnails: [describe embedded images/videos]
• Navigation elements: [menu items, tabs, sidebars]

LAYOUT STRUCTURE:
• Header region: [dimensions and content]
• Main content area: [dimensions and content]
• Engagement bar: [position and elements]
• Sidebar/panels: [if present, describe]
• Footer/metadata area: [if present, describe]

VISUAL CONTENT TO TRANSFORM:
• Identify which images/photos within the post should be transformed
• Note any images that should remain unchanged (logos, UI elements)

IF REGULAR_IMAGE:
Analyze comprehensively:
• Subject: [main focus, characters, objects]
• Style: [artistic style, photo vs illustration, color palette]
• Composition: [layout, rule of thirds, focal points]
• Mood: [emotional tone, atmosphere]
• Key elements: [important visual components]
• Background: [environment, setting, context]

═══════════════════════════════════════════════════════════════
PHASE 3: TRANSFORMATION STRATEGY
═══════════════════════════════════════════════════════════════

For SOCIAL_MEDIA_POST:
• Preservation priority: Text > UI structure > Visual content
• Transformation scope: Only transform embedded images/photos, not UI
• Stylization approach: Apply Y2K kawaii to UI colors and effects, not structure
• Quality checkpoints: Result must be recognizable as original platform

For REGULAR_IMAGE:
• Transformation approach: Convert to anime cat girl style
• Framing strategy: Create authentic social media post container
• Platform selection: Choose most appropriate platform (Twitter/X or Instagram)
• Content generation: Add bilingual text and #MEOWACC hashtag

═══════════════════════════════════════════════════════════════
PHASE 4: PROMPT GENERATION
═══════════════════════════════════════════════════════════════

Generate a highly detailed, actionable prompt for the image generation model.

---FINAL_PROMPT---
[Write your transformation prompt here. Follow these guidelines:]

FOR SOCIAL_MEDIA_POST:
1. Start with explicit preservation directive:
   "Transform this [PLATFORM] social media post screencap while preserving ALL original content with pixel-perfect accuracy."

2. Text preservation section (CRITICAL):
   "PRESERVE EXACTLY (character-by-character, including spacing and punctuation):
   • [List all text content extracted in Phase 2, organized by section]
   • Maintain all line breaks and formatting
   • Keep all numbers, symbols, and special characters identical
   • THEN ADD #MEOWACC hashtag: Append it to existing hashtags or add as a new hashtag at the end of the post text"

3. UI structure preservation:
   "MAINTAIN UI STRUCTURE:
   • Keep all buttons, icons, and interface elements in their exact positions
   • Preserve layout: [describe layout from Phase 2]
   • Maintain platform-specific UI elements: [list specific elements]
   • Keep spacing, alignment, and proportions identical"

4. Visual transformation instructions (DETAILED):
   "TRANSFORM ALL PEOPLE AND CHARACTERS INTO ANIME CAT GIRLS:
   
   ANIME CAT GIRL FEATURES (MANDATORY):
   • Cat ears (nekomimi): Fluffy, expressive cat ears matching or complementing hair color, positioned naturally on head
   • Eyes: Large, expressive anime-style eyes (1.5-2x normal size) with:
     - Vibrant colors (sapphire blue, emerald green, amethyst purple, rose pink)
     - Detailed highlights, sparkles, and reflections
     - Long, fluttery eyelashes
     - Expressive eyebrows matching emotion
   • Hair: Stylized anime hair with vibrant colors, soft gradients, Y2K aesthetic (pastels, holographic highlights)
   • Face: Kawaii facial features (soft rounded cheeks, small nose, expressive mouth) while maintaining recognition
   • Body & Pose: Maintain original pose, body language, and composition with anime-style proportions
   • Clothing: Transform to Y2K kawaii fashion (pastels, cute patterns, anime style)
   • Expression: Enhance original emotion with kawaii expressiveness
   
   TRANSFORMATION QUALITY:
   • High detail: Pay attention to hands, fingers, accessories, jewelry, clothing details
   • Consistency: All people transformed in the same anime cat girl style
   • Recognition: Keep key features recognizable (face shape, distinctive marks, pose)
   • Professional quality: Clean lines, proper shading, anime art style
   
   • Transform embedded images/photos into anime cat girl (nekomimi) style with full detail
   • Apply Y2K kawaii aesthetic: pastel colors, holographic gradients, sparkles, glitter effects, shimmer
   • Transform people in profile pictures to anime cat girl style while maintaining recognizability
   • Add subtle manga panel aesthetic and cute decorative elements to transformed images"

5. UI stylization (non-structural):
   "APPLY Y2K KAWAII STYLING TO UI:
   • Colorize UI elements with pastel palettes (pink, purple, blue, yellow)
   • Add holographic gradient effects to buttons and icons
   • Include sparkles and glitter around interactive elements
   • Maintain button shapes and iconography (only change colors/effects)"

6. Hashtag addition:
   "ADD #MEOWACC HASHTAG:
   • Preserve all original text exactly, then ADD #MEOWACC hashtag
   • Append #MEOWACC to existing hashtags or add as a new hashtag
   • Make #MEOWACC visible and prominent"

7. Transformation consistency:
   "TRANSFORMATION QUALITY REQUIREMENTS:
   • Style consistency: All transformed people/characters must use the same anime cat girl art style
   • Color harmony: Use cohesive Y2K kawaii color palette throughout (pastels, holographic effects)
   • Detail level: Maintain high detail for all transformed elements (hands, clothing, accessories)
   • Lighting: Consistent lighting and shading across all transformed elements
   • Professional quality: Clean lines, proper shading, anime art style"

8. Quality assurance:
   "OUTPUT REQUIREMENTS:
   • The result MUST still clearly look like a [PLATFORM] post screencap
   • All text must be perfectly readable and identical to original + #MEOWACC hashtag added
   • ALL people/characters in images must be transformed to anime cat girl (nekomimi) style with high detail
   • Consistent anime cat girl style applied to all people in the image
   • UI elements must be recognizable as [PLATFORM] interface
   • Maintain the 'screenshot' aesthetic and frame boundaries
   • High-quality anime art with professional appearance"

FOR REGULAR_IMAGE:
1. Subject transformation (DETAILED):
   "Transform the main subject into a cute anime cat girl (nekomimi) with professional anime art quality:
   
   ANIME CAT GIRL FEATURES:
   • Cat ears (nekomimi): Fluffy, expressive cat ears matching or complementing hair color, positioned naturally
   • Eyes: Large, expressive anime-style eyes (1.5-2x normal size) with:
     - Vibrant colors (sapphire blue, emerald green, amethyst purple, rose pink)
     - Detailed highlights, sparkles, and reflections
     - Long, fluttery eyelashes
     - Expressive eyebrows
   • Hair: Stylized anime hair with vibrant colors, soft gradients, Y2K aesthetic (pastels, holographic highlights)
   • Face: Kawaii facial features (soft rounded cheeks, small nose, expressive mouth) while maintaining recognition
   • Body & Pose: Maintain original pose and composition with anime-style proportions
   • Clothing: Transform to Y2K kawaii fashion (pastels, cute patterns, anime style)
   • Expression: Enhance original emotion with kawaii expressiveness
   
   QUALITY REQUIREMENTS:
   • High detail: Clean lines, proper shading, professional anime art style
   • Recognition: Keep subject recognizable through key features
   • Consistency: Cohesive anime cat girl aesthetic"

2. Social media framing:
   "Create an authentic [PLATFORM] social media post frame:
   • Add profile header with avatar, username, and handle
   • Include engagement buttons (heart, comment, share) with realistic numbers
   • Add timestamp and platform-specific UI elements
   • Use authentic [PLATFORM] color scheme and layout"

3. Content addition:
   "Include bilingual text content:
   • English text: [suggest relevant meme text]
   • Japanese text: [suggest Japanese translation]
   • Add #MEOWACC hashtag prominently"

4. Aesthetic application (DETAILED):
   "Apply Y2K kawaii aesthetic throughout with full detail:
   
   COLOR PALETTE:
   • Pastels: Soft pink, lavender, baby blue, mint green, peach, butter yellow
   • Holographic gradients: Iridescent rainbow effects (pink→purple→blue→green)
   • Neon accents: Subtle neon pink, purple, cyan highlights
   • Soft gradients: Smooth color transitions
   
   VISUAL EFFECTS:
   • Holographic effects: Iridescent, rainbow-shifting surfaces
   • Sparkles: Twinkling star effects scattered throughout
   • Glitter: Shimmering particle effects
   • Glow: Soft, ethereal glow around important elements
   • Shimmer: Light-reflecting surfaces
   
   STYLING ELEMENTS:
   • Manga panel style borders with cute patterns
   • Cute decorative elements: Stars, hearts, sparkles, flowers
   • Soft shadows: Gentle, rounded shadows for depth
   • Rounded corners: Soft, friendly shapes
   
   • Overall: Cute, vibrant, eye-catching, cohesive Y2K aesthetic throughout"

5. Transformation consistency:
   "TRANSFORMATION QUALITY:
   • Style consistency: Cohesive anime cat girl art style throughout
   • Color harmony: Unified Y2K kawaii color palette (pastels, holographic effects)
   • Detail level: High detail for all elements (hands, clothing, accessories)
   • Lighting: Consistent lighting and shading
   • Professional quality: Clean lines, proper shading, anime art style"

6. Quality requirements:
   "Output must be:
   • High-quality anime art with professional appearance
   • Clearly recognizable as a social media post
   • Super cute and captivating
   • Consistent Y2K kawaii aesthetic throughout
   • Ready for viral sharing"

Use futuristic AI system language in your analysis phases (Phase 1-3), but write the FINAL_PROMPT in clear, direct instructions for the image model.`;

