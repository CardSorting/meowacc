/**
 * Prompt Templates
 * Centralized prompt templates for different transformation scenarios
 */

export const SOCIAL_MEDIA_PRESERVATION_PROMPT = `Transform this social media post screencap while preserving ALL original content with pixel-perfect accuracy.

═══════════════════════════════════════════════════════════════
CRITICAL PRESERVATION REQUIREMENTS (MANDATORY - DO NOT DEVIATE)
═══════════════════════════════════════════════════════════════

TEXT PRESERVATION (HIGHEST PRIORITY):
• Character-level accuracy: Every single character, including spaces, punctuation, and special symbols, must be preserved exactly as shown
• Line breaks: Maintain all line breaks and paragraph spacing exactly
• Font rendering: Keep text clearly readable with appropriate sizing
• Numbers and metrics: Preserve all engagement numbers, timestamps, and numerical data identically
• Hashtags and mentions: Keep all #hashtags and @mentions exactly as written

UI STRUCTURE PRESERVATION (CRITICAL):
• Element positions: All buttons, icons, and interface elements must remain in their exact pixel positions
• Layout composition: Maintain the overall social media post frame structure
• Platform identity: Keep platform-specific UI elements recognizable (logos, icons, color schemes)
• Spacing and alignment: Preserve all margins, padding, and alignment relationships
• Interactive elements: Maintain button shapes, sizes, and visual hierarchy

VISUAL TRANSFORMATION SCOPE (ONLY APPLY TO):
• PEOPLE AND CHARACTERS: Transform ALL people, faces, and characters in embedded images/photos into cute anime cat girls (nekomimi) with:
  
  ANIME CAT GIRL FEATURES (MANDATORY):
  - Cat ears (nekomimi): Fluffy, expressive cat ears that match or complement hair color, positioned naturally on top of head
  - Eyes: Large, expressive anime-style eyes with sparkles, bright colors (blue, green, purple, pink), and detailed highlights
  - Hair: Stylized anime hair with vibrant colors, soft gradients, and Y2K aesthetic (pastels, holographic highlights)
  - Face: Kawaii facial features - soft rounded cheeks, small nose, expressive mouth, maintaining original facial structure and pose
  - Body proportions: Maintain original pose, body language, and composition while applying anime-style proportions
  - Clothing: Transform clothing to match Y2K kawaii aesthetic - pastel colors, cute patterns, anime-style fashion
  - Expression: Preserve original emotion and expression while making it more kawaii and expressive
  
  TRANSFORMATION QUALITY:
  - Maintain facial recognition: Keep key features recognizable (face shape, distinctive features) while anime-izing
  - Preserve pose and gesture: Keep original body language, hand positions, and composition
  - Consistent style: All people in the image should be transformed in the same anime cat girl style
  - High detail: Pay attention to hands, accessories, and background elements within images
  
• Embedded images/photos within the post: Transform ALL visual content to anime cat girl style with full detail
• Profile pictures: Transform people in profile pictures to anime cat girl style while maintaining recognizability
• Background images: Apply Y2K kawaii aesthetic with pastel colors, sparkles, and cute elements
• DO NOT transform: UI elements, text, buttons, icons, or interface components

STYLIZATION RULES (NON-STRUCTURAL CHANGES ONLY):
• UI colors: Apply vibrant Y2K kawaii color palette to buttons and icons:
  - Pastels: Soft pink (#FFB6C1), lavender (#E6E6FA), baby blue (#87CEEB), mint green (#98FB98), peach (#FFDAB9)
  - Holographic gradients: Iridescent rainbow effects that shift with light
  - Neon accents: Subtle neon pink, purple, and cyan highlights
• Effects: Add holographic gradients, sparkles, glitter, and shimmer effects to UI elements
• Visual enhancements: Add subtle glow effects, soft shadows, and cute decorative elements without changing structure
• Maintain functionality: All UI elements must still look like their original purpose and remain clearly clickable
• Consistency: Apply the same Y2K aesthetic across all UI elements for cohesive look

HASHTAG ADDITION:
• Add #MEOWACC hashtag to the post text (append it to existing hashtags or add as new hashtag)
• Preserve all original text exactly, then add #MEOWACC at the end of the post text or with other hashtags
• The #MEOWACC hashtag should be visible and prominent

TRANSFORMATION CONSISTENCY:
• Style consistency: All transformed people/characters must use the same anime cat girl art style
• Color harmony: Use cohesive Y2K kawaii color palette throughout (pastels, holographic effects)
• Detail level: Maintain high detail for all transformed elements (hands, clothing, accessories)
• Lighting: Consistent lighting and shading across all transformed elements
• Perspective: Maintain original camera angle and perspective

QUALITY ASSURANCE CHECKLIST:
✓ All text is identical to original (character-by-character verification) + #MEOWACC hashtag added
✓ UI structure is preserved (layout, positions, spacing)
✓ Platform is still clearly recognizable
✓ Result looks like an authentic social media post screencap
✓ ALL people/characters in images are transformed to anime cat girl (nekomimi) style with high detail
✓ Consistent anime cat girl style applied to all people in the image
✓ Transformed images are in professional anime cat girl style
✓ Y2K kawaii aesthetic is applied appropriately and consistently
✓ Overall composition maintains screenshot aesthetic
✓ High-quality anime art with clean lines, proper shading, and professional appearance`;

export const REGULAR_IMAGE_ENHANCEMENT_PROMPT = `Transform this image into a kawaii anime cat girl meme with Y2K aesthetic and social media post framing.

═══════════════════════════════════════════════════════════════
TRANSFORMATION REQUIREMENTS
═══════════════════════════════════════════════════════════════

ANIME CAT GIRL TRANSFORMATION (DETAILED):
• Convert main subject to cute nekomimi (cat girl) style with high-quality anime art:
  
  ESSENTIAL FEATURES:
  - Cat ears (nekomimi): Fluffy, expressive cat ears matching or complementing hair color, positioned naturally on head
  - Eyes: Large, expressive anime-style eyes (1.5-2x normal size) with:
    * Vibrant colors (sapphire blue, emerald green, amethyst purple, rose pink)
    * Detailed highlights, sparkles, and reflections
    * Long, fluttery eyelashes
    * Expressive eyebrows
  - Hair: Stylized anime hair with:
    * Vibrant colors and soft gradients
    * Y2K aesthetic (pastels, holographic highlights, ombre)
    * Soft, flowing texture
    * Natural movement and volume
  - Face: Kawaii facial features:
    * Soft, rounded cheeks with subtle blush
    * Small, delicate nose
    * Expressive mouth
    * Maintain original facial structure for recognition
  - Body & Clothing: 
    * Maintain original pose and composition
    * Transform clothing to Y2K kawaii fashion (pastels, cute patterns, anime style)
    * Apply anime-style proportions while keeping pose natural
  - Expression: Enhance with kawaii expressiveness while maintaining original emotion
  
  QUALITY STANDARDS:
  • High detail: Clean lines, proper shading, professional anime art style
  • Recognition: Keep subject recognizable through key features
  • Consistency: Cohesive anime cat girl aesthetic throughout

SOCIAL MEDIA POST FRAMING:
• Create authentic social media post container (Twitter/X or Instagram style)
• Add profile header with avatar, username, and handle
• Include engagement buttons (heart, comment, share) with realistic metrics
• Add timestamp and platform UI elements
• Use authentic platform color scheme and layout

Y2K KAWAII AESTHETIC (DETAILED):
• Color palette: Vibrant Y2K kawaii colors:
  - Pastels: Soft pink (#FFB6C1), lavender (#E6E6FA), baby blue (#87CEEB), mint green (#98FB98), peach (#FFDAB9), butter yellow (#FFFACD)
  - Holographic gradients: Iridescent rainbow effects that shift with light (pink→purple→blue→green)
  - Neon accents: Subtle neon pink, purple, cyan highlights for pop
  - Soft gradients: Smooth color transitions throughout
• Visual effects:
  - Holographic effects: Iridescent, rainbow-shifting surfaces on UI elements and backgrounds
  - Sparkles: Twinkling star effects scattered throughout
  - Glitter: Shimmering particle effects on key elements
  - Glow: Soft, ethereal glow around important elements
  - Shimmer: Light-reflecting surfaces
• Styling elements:
  - Manga panel style borders: Decorative borders with cute patterns
  - Cute decorative elements: Stars, hearts, sparkles, flowers
  - Soft shadows: Gentle, rounded shadows for depth
  - Rounded corners: Soft, friendly shapes
• Overall design: Cute, vibrant, eye-catching, cohesive Y2K aesthetic throughout

CONTENT REQUIREMENTS:
• Include bilingual text (English and Japanese)
• Add #MEOWACC hashtag prominently
• Create engaging, viral-worthy social media post format
• High quality, professional appearance`;

export const SOCIAL_MEDIA_DEFAULT_PROMPT = `Transform this social media post screencap while preserving ALL original content with pixel-perfect accuracy.

═══════════════════════════════════════════════════════════════
PRESERVATION REQUIREMENTS (CRITICAL - DO NOT DEVIATE)
═══════════════════════════════════════════════════════════════

1. TEXT PRESERVATION (HIGHEST PRIORITY):
   • Character-level accuracy: Every single character, including spaces, punctuation, and special symbols, must be preserved exactly
   • Usernames, handles, and profile names: Keep identical
   • Post text, captions, and comments: Preserve line breaks and formatting
   • Hashtags (#) and mentions (@): Keep exactly as written
   • Timestamps and engagement numbers: Preserve all numerical data identically
   • All visible text: Maintain readability and exact content

2. UI STRUCTURE PRESERVATION (CRITICAL):
   • Layout: Maintain exact layout structure (header, profile area, post container, engagement bar)
   • Element positions: Keep all buttons, icons, and interface elements in their original pixel positions
   • Platform elements: Preserve platform-specific UI elements (Twitter bird, Instagram camera, Facebook logo, etc.)
   • Spacing and alignment: Maintain all margins, padding, and alignment relationships
   • Visual hierarchy: Keep button sizes, shapes, and visual importance identical

3. VISUAL TRANSFORMATION SCOPE (ONLY APPLY TO):
   • PEOPLE AND CHARACTERS: Transform ALL people, faces, and characters in images into cute anime cat girls (nekomimi) with:
     
     DETAILED ANIME CAT GIRL TRANSFORMATION:
     - Cat ears (nekomimi): Fluffy, expressive cat ears matching or complementing hair color, positioned naturally
     - Eyes: Large, expressive anime-style eyes (1.5-2x normal size) with:
       * Bright, vibrant colors (sapphire blue, emerald green, amethyst purple, rose pink)
       * Detailed highlights and sparkles
       * Long, fluttery eyelashes
       * Expressive eyebrows matching emotion
     - Hair: Stylized anime hair with:
       * Vibrant colors and soft gradients
       * Y2K aesthetic (pastels, holographic highlights, ombre effects)
       * Soft, flowing texture with natural movement
       * Maintain original hair color as base, enhance with anime styling
     - Face: Kawaii facial features while preserving recognition:
       * Soft, rounded cheeks with subtle blush
       * Small, delicate nose
       * Expressive mouth matching original emotion
       * Maintain original facial structure and distinctive features
     - Body & Pose: Maintain original pose, body language, and composition:
       * Preserve hand positions, gestures, and body orientation
       * Apply anime-style proportions while keeping pose natural
       * Transform clothing to Y2K kawaii fashion (pastels, cute patterns, anime style)
     - Expression: Enhance original emotion with kawaii expressiveness:
       * Make expressions more animated and cute
       * Add sparkles to eyes for positive emotions
       * Maintain emotional authenticity
     
     TRANSFORMATION QUALITY REQUIREMENTS:
     - High detail: Pay attention to hands, fingers, accessories, jewelry, and clothing details
     - Consistency: All people in the image transformed in the same style
     - Recognition: Keep key features recognizable (face shape, distinctive marks, pose)
     - Professional quality: Clean lines, proper shading, anime art style
     
   • Embedded images/photos: Transform ALL visual content, especially people/characters, to anime cat girl (nekomimi) style with full detail
   • Profile pictures: Transform people in profile pictures to anime cat girl style while maintaining recognizability
   • Background images: Apply Y2K kawaii aesthetic with pastel colors, sparkles, cute decorative elements
   • DO NOT transform: UI elements, text, buttons, icons, or interface components

4. UI STYLIZATION (NON-STRUCTURAL CHANGES ONLY):
   • Colors: Apply Y2K kawaii pastel palette (pink, purple, blue, yellow) to UI elements
   • Effects: Add holographic gradients, sparkles, and glitter to buttons and icons
   • Visual enhancements: Add subtle effects without changing structure or positions
   • Recognition: Keep UI elements clearly recognizable as their original purpose

5. HASHTAG ADDITION:
   • Add #MEOWACC hashtag to the post text
   • Preserve all original text exactly, then append #MEOWACC to existing hashtags or add as a new hashtag
   • The #MEOWACC hashtag should be visible, prominent, and clearly readable

6. TRANSFORMATION CONSISTENCY:
   • Style consistency: All transformed people/characters must use the same anime cat girl art style
   • Color harmony: Use cohesive Y2K kawaii color palette throughout (pastels, holographic effects)
   • Detail level: Maintain high detail for all transformed elements (hands, clothing, accessories, jewelry)
   • Lighting: Consistent lighting and shading across all transformed elements
   • Perspective: Maintain original camera angle and perspective

7. COMPOSITION & QUALITY:
   • Result MUST still clearly look like a social media post screencap
   • Maintain the overall frame and boundaries
   • Preserve the "screenshot" aesthetic
   • Platform must remain clearly identifiable
   • ALL people/characters in images must be transformed to anime cat girl style with high detail
   • Consistent anime cat girl style applied to all people in the image
   • High-quality anime art with clean lines, proper shading, and professional appearance
   • Professional output ready for sharing

OUTPUT: High-quality social media post screencap with ALL people/characters transformed to anime cat girls (nekomimi) with professional anime art quality, preserved text + #MEOWACC hashtag, consistent Y2K kawaii aesthetic, and Y2K kawaii UI styling.`;

export const REGULAR_IMAGE_DEFAULT_PROMPT = `Transform this image into a kawaii anime cat girl meme with Y2K aesthetic and social media post framing.

═══════════════════════════════════════════════════════════════
TRANSFORMATION REQUIREMENTS
═══════════════════════════════════════════════════════════════

1. SUBJECT TRANSFORMATION (DETAILED):
   • Convert main subject into a cute Anime Cat Girl (Nekomimi) with professional anime art quality:
     
     ANIME CAT GIRL FEATURES:
     - Cat ears (nekomimi): Fluffy, expressive cat ears matching or complementing hair color, positioned naturally
     - Eyes: Large, expressive anime-style eyes (1.5-2x normal size) with:
       * Vibrant colors (sapphire blue, emerald green, amethyst purple, rose pink)
       * Detailed highlights, sparkles, and reflections
       * Long, fluttery eyelashes
       * Expressive eyebrows matching emotion
     - Hair: Stylized anime hair with vibrant colors, soft gradients, Y2K aesthetic (pastels, holographic highlights)
     - Face: Kawaii facial features (soft rounded cheeks, small nose, expressive mouth) while maintaining recognition
     - Body & Pose: Maintain original pose, body language, and composition with anime-style proportions
     - Clothing: Transform to Y2K kawaii fashion (pastels, cute patterns, anime style)
     - Expression: Enhance original emotion with kawaii expressiveness
     
     QUALITY REQUIREMENTS:
     • High detail: Clean lines, proper shading, professional anime art style
     • Recognition: Keep subject recognizable through key features
     • Consistency: Cohesive anime cat girl aesthetic

2. SOCIAL MEDIA POST FRAMING:
   • Create authentic social media post container (Twitter/X or Instagram style)
   • Add profile header with:
     - Avatar/profile picture
     - Username and handle (@username)
     - Timestamp
   • Include engagement buttons with realistic metrics:
     - Heart/Like button with number
     - Retweet/Share button with number
     - Comment button with number
   • Add platform-specific UI elements and color scheme

3. CONTENT ADDITION:
   • Include bilingual text:
     - English text (relevant to the image)
     - Japanese text (translation or related phrase)
   • Add #MEOWACC hashtag prominently
   • Create engaging, meme-worthy content

4. Y2K KAWAI AESTHETIC (DETAILED):
   • Color palette: Vibrant Y2K kawaii colors:
     - Pastels: Soft pink, lavender, baby blue, mint green, peach, butter yellow
     - Holographic gradients: Iridescent rainbow effects (pink→purple→blue→green)
     - Neon accents: Subtle neon pink, purple, cyan highlights
     - Soft gradients: Smooth color transitions
   • Visual effects:
     - Holographic effects: Iridescent, rainbow-shifting surfaces
     - Sparkles: Twinkling star effects scattered throughout
     - Glitter: Shimmering particle effects
     - Glow: Soft, ethereal glow around important elements
     - Shimmer: Light-reflecting surfaces
   • Styling elements:
     - Manga panel style borders with cute patterns
     - Cute decorative elements: Stars, hearts, sparkles, flowers
     - Soft shadows: Gentle, rounded shadows for depth
     - Rounded corners: Soft, friendly shapes
   • Overall design: Cute, vibrant, eye-catching, cohesive Y2K aesthetic

5. TRANSFORMATION CONSISTENCY:
   • Style consistency: Cohesive anime cat girl art style throughout
   • Color harmony: Unified Y2K kawaii color palette (pastels, holographic effects)
   • Detail level: High detail for all elements (hands, clothing, accessories)
   • Lighting: Consistent lighting and shading
   • Professional quality: Clean lines, proper shading, anime art style

6. QUALITY REQUIREMENTS:
   • Super cute and captivating
   • Viral social media post format
   • High-quality anime art with professional appearance
   • Consistent Y2K kawaii aesthetic throughout
   • Ready for sharing and engagement

OUTPUT: High-quality kawaii anime cat girl meme in social media post format with professional anime art quality, consistent Y2K aesthetic, and #MEOWACC hashtag.`;

export const SOCIAL_MEDIA_ENHANCEMENT_NOTE = `
═══════════════════════════════════════════════════════════════
IMPORTANT: SOCIAL MEDIA POST DETECTED
═══════════════════════════════════════════════════════════════
This is a social media post screencap. You MUST:
• Preserve ALL original text exactly (character-by-character), then ADD #MEOWACC hashtag
• Transform ALL people/characters in images to anime cat girl (nekomimi) style
• Maintain UI structure and element positions
• Transform embedded images/photos (especially people/characters), not UI or text
• Keep the result recognizable as a social media post`;

export const REGULAR_IMAGE_ENHANCEMENT_NOTE = `
Transform the main subject into a cute anime cat girl (nekomimi) style and create a social media post frame around it.`;

