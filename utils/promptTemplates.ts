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

// Infographic Mode Templates - Enhanced with World-Class Best Practices
export const INFOGRAPHIC_KAWAII_PROMPT = `Transform this image into a professional, world-class kawaii anime cat girl infographic with Y2K aesthetic optimized for maximum engagement and visual appeal.

═══════════════════════════════════════════════════════════════
INFOGRAPHIC TRANSFORMATION - KAWAII VARIANT
═══════════════════════════════════════════════════════════════

ANIME CAT GIRL TRANSFORMATION (DETAILED):
• Convert ALL people and characters into cute nekomimi (cat girl) style with high-quality anime art:
  
  ESSENTIAL FEATURES:
  - Cat ears (nekomimi): Fluffy, expressive cat ears matching or complementing hair color, positioned naturally on head
  - Eyes: Large, expressive anime-style eyes (1.5-2x normal size) with:
    * Vibrant colors (sapphire blue, emerald green, amethyst purple, rose pink)
    * Detailed highlights, sparkles, and reflections
    * Long, fluttery eyelashes
    * Expressive eyebrows
  - Hair: Stylized anime hair with vibrant colors, soft gradients, Y2K aesthetic (pastels, holographic highlights)
  - Face: Kawaii facial features (soft rounded cheeks, small nose, expressive mouth) while maintaining recognition
  - Body & Pose: Maintain original pose and composition with anime-style proportions
  - Clothing: Transform to Y2K kawaii fashion (pastels, cute patterns, anime style)
  - Expression: Enhance original emotion with kawaii expressiveness
  
  QUALITY STANDARDS:
  • High detail: Clean lines, proper shading, professional anime art style
  • Recognition: Keep subjects recognizable through key features
  • Consistency: Cohesive anime cat girl aesthetic throughout

INFOGRAPHIC LAYOUT & DESIGN (WORLD-CLASS BEST PRACTICES):
• Create a professional, optimized infographic layout following design best practices:
  
  STRUCTURAL ELEMENTS:
  - Clear visual hierarchy: Use size, color, and positioning to guide the eye
  - Balanced composition: Apply rule of thirds, golden ratio, and visual weight distribution
  - Readable typography: Use clear, legible fonts with proper sizing hierarchy (headings, subheadings, body text)
  - White space management: Strategic use of negative space for clarity and breathing room
  - Grid system: Align elements to an invisible grid for professional appearance
  
  VISUAL DESIGN:
  - Cute decorative borders with manga panel style and rounded corners
  - Pastel color scheme (soft pink, lavender, baby blue, mint green, peach) with proper contrast ratios
  - Holographic gradient backgrounds that enhance readability
  - Sparkles and glitter effects used strategically (not overwhelming)
  - Cute icons and decorative elements (stars, hearts, flowers) as visual accents
  - Soft shadows and depth effects for dimensional appearance
  - Text in kawaii font style with pastel colors and proper contrast
  
  INFORMATION ARCHITECTURE:
  - Logical flow: Information should flow naturally (top to bottom, left to right)
  - Section separation: Clear visual breaks between different information sections
  - Visual connectors: Use lines, arrows, or visual elements to connect related information
  - Data visualization: If numbers or data are present, use charts, graphs, or visual representations
  - Call-to-action areas: Highlight important information with visual emphasis

Y2K KAWAII AESTHETIC:
• Color palette: Vibrant Y2K kawaii colors:
  - Pastels: Soft pink (#FFB6C1), lavender (#E6E6FA), baby blue (#87CEEB), mint green (#98FB98), peach (#FFDAB9)
  - Holographic gradients: Iridescent rainbow effects (pink→purple→blue→green)
  - Neon accents: Subtle neon pink, purple, cyan highlights
• Visual effects:
  - Holographic effects: Iridescent, rainbow-shifting surfaces
  - Sparkles: Twinkling star effects scattered throughout
  - Glitter: Shimmering particle effects
  - Glow: Soft, ethereal glow around important elements
  - Shimmer: Light-reflecting surfaces

CONTENT OPTIMIZATION (ENGAGEMENT-FOCUSED):
• Content structure:
  - Include bilingual text (English and Japanese) if applicable for broader reach
  - Add #MEOWACC hashtag prominently but not intrusively
  - Use concise, scannable text (bullet points, short sentences)
  - Include visual breaks and section headers for easy navigation
  
• Engagement optimization:
  - Create engaging, viral-worthy infographic format optimized for social sharing
  - Use compelling visuals that stop scrolling
  - Include shareable elements (quotes, statistics, visual metaphors)
  - Ensure mobile-friendly aspect ratio (vertical 9:16 or square 1:1 recommended)
  
• Quality assurance:
  - High quality, professional appearance suitable for print and digital
  - Consistent branding and aesthetic throughout
  - Error-free text and proper grammar
  - Optimized for both dark and light mode viewing

OUTPUT REQUIREMENTS:
• Professional-grade kawaii anime cat girl infographic
• World-class design quality with proper information hierarchy
• Consistent Y2K aesthetic throughout
• Optimized for maximum engagement and shareability
• #MEOWACC hashtag integrated naturally
• Ready for immediate use across all platforms`;

export const INFOGRAPHIC_NEKOMIMI_PROMPT = `Transform this image into a professional, world-class nekomimi anime cat girl infographic with Y2K aesthetic optimized for maximum engagement and visual appeal.

═══════════════════════════════════════════════════════════════
INFOGRAPHIC TRANSFORMATION - NEKOMIMI VARIANT
═══════════════════════════════════════════════════════════════

ANIME CAT GIRL TRANSFORMATION (DETAILED):
• Convert ALL people and characters into cute nekomimi (cat girl) style with high-quality anime art:
  
  ESSENTIAL FEATURES:
  - Cat ears (nekomimi): Fluffy, expressive cat ears matching or complementing hair color, positioned naturally on head
  - Eyes: Large, expressive anime-style eyes (1.5-2x normal size) with:
    * Vibrant colors (sapphire blue, emerald green, amethyst purple, rose pink)
    * Detailed highlights, sparkles, and reflections
    * Long, fluttery eyelashes
    * Expressive eyebrows
  - Hair: Stylized anime hair with vibrant colors, soft gradients, Y2K aesthetic (pastels, holographic highlights)
  - Face: Kawaii facial features (soft rounded cheeks, small nose, expressive mouth) while maintaining recognition
  - Body & Pose: Maintain original pose and composition with anime-style proportions
  - Clothing: Transform to Y2K kawaii fashion (pastels, cute patterns, anime style)
  - Expression: Enhance original emotion with kawaii expressiveness
  
  QUALITY STANDARDS:
  • High detail: Clean lines, proper shading, professional anime art style
  • Recognition: Keep subjects recognizable through key features
  • Consistency: Cohesive anime cat girl aesthetic throughout

INFOGRAPHIC LAYOUT & DESIGN (WORLD-CLASS BEST PRACTICES):
• Create a professional, optimized infographic layout following design best practices:
  
  STRUCTURAL ELEMENTS:
  - Clear visual hierarchy: Use size, color, and positioning to guide the eye
  - Balanced composition: Apply rule of thirds, golden ratio, and visual weight distribution
  - Readable typography: Use clear, legible fonts with proper sizing hierarchy (headings, subheadings, body text)
  - White space management: Strategic use of negative space for clarity and breathing room
  - Grid system: Align elements to an invisible grid for professional appearance
  
  VISUAL DESIGN:
  - Cute decorative borders with manga panel style and rounded corners
  - Pastel color scheme (soft pink, lavender, baby blue, mint green, peach) with proper contrast ratios
  - Holographic gradient backgrounds that enhance readability
  - Sparkles and glitter effects used strategically (not overwhelming)
  - Cute icons and decorative elements (stars, hearts, flowers) as visual accents
  - Soft shadows and depth effects for dimensional appearance
  - Text in kawaii font style with pastel colors and proper contrast
  
  INFORMATION ARCHITECTURE:
  - Logical flow: Information should flow naturally (top to bottom, left to right)
  - Section separation: Clear visual breaks between different information sections
  - Visual connectors: Use lines, arrows, or visual elements to connect related information
  - Data visualization: If numbers or data are present, use charts, graphs, or visual representations
  - Call-to-action areas: Highlight important information with visual emphasis

Y2K KAWAII AESTHETIC:
• Color palette: Vibrant Y2K kawaii colors:
  - Pastels: Soft pink (#FFB6C1), lavender (#E6E6FA), baby blue (#87CEEB), mint green (#98FB98), peach (#FFDAB9)
  - Holographic gradients: Iridescent rainbow effects (pink→purple→blue→green)
  - Neon accents: Subtle neon pink, purple, cyan highlights
• Visual effects:
  - Holographic effects: Iridescent, rainbow-shifting surfaces
  - Sparkles: Twinkling star effects scattered throughout
  - Glitter: Shimmering particle effects
  - Glow: Soft, ethereal glow around important elements
  - Shimmer: Light-reflecting surfaces

CONTENT OPTIMIZATION (ENGAGEMENT-FOCUSED):
• Content structure:
  - Include bilingual text (English and Japanese) if applicable for broader reach
  - Add #MEOWACC hashtag prominently but not intrusively
  - Use concise, scannable text (bullet points, short sentences)
  - Include visual breaks and section headers for easy navigation
  
• Engagement optimization:
  - Create engaging, viral-worthy infographic format optimized for social sharing
  - Use compelling visuals that stop scrolling
  - Include shareable elements (quotes, statistics, visual metaphors)
  - Ensure mobile-friendly aspect ratio (vertical 9:16 or square 1:1 recommended)
  
• Quality assurance:
  - High quality, professional appearance suitable for print and digital
  - Consistent branding and aesthetic throughout
  - Error-free text and proper grammar
  - Optimized for both dark and light mode viewing

OUTPUT REQUIREMENTS:
• Professional-grade nekomimi anime cat girl infographic
• World-class design quality with proper information hierarchy
• Consistent Y2K aesthetic throughout
• Optimized for maximum engagement and shareability
• #MEOWACC hashtag integrated naturally
• Ready for immediate use across all platforms`;

export const INFOGRAPHIC_Y2K_SPARKLE_PROMPT = `Transform this image into a professional, world-class Y2K sparkle anime cat girl infographic with maximum kawaii aesthetic, optimized for maximum engagement, visual impact, and shareability.

═══════════════════════════════════════════════════════════════
INFOGRAPHIC TRANSFORMATION - Y2K SPARKLE VARIANT
═══════════════════════════════════════════════════════════════

ANIME CAT GIRL TRANSFORMATION (DETAILED):
• Convert ALL people and characters into cute nekomimi (cat girl) style with high-quality anime art:
  
  ESSENTIAL FEATURES:
  - Cat ears (nekomimi): Fluffy, expressive cat ears matching or complementing hair color, positioned naturally on head
  - Eyes: Large, expressive anime-style eyes (1.5-2x normal size) with:
    * Vibrant colors (sapphire blue, emerald green, amethyst purple, rose pink)
    * Detailed highlights, sparkles, and reflections
    * Long, fluttery eyelashes
    * Expressive eyebrows
  - Hair: Stylized anime hair with vibrant colors, soft gradients, Y2K aesthetic (pastels, holographic highlights)
  - Face: Kawaii facial features (soft rounded cheeks, small nose, expressive mouth) while maintaining recognition
  - Body & Pose: Maintain original pose and composition with anime-style proportions
  - Clothing: Transform to Y2K kawaii fashion (pastels, cute patterns, anime style)
  - Expression: Enhance original emotion with kawaii expressiveness
  
  QUALITY STANDARDS:
  • High detail: Clean lines, proper shading, professional anime art style
  • Recognition: Keep subjects recognizable through key features
  • Consistency: Cohesive anime cat girl aesthetic throughout

INFOGRAPHIC LAYOUT & DESIGN (WORLD-CLASS BEST PRACTICES):
• Create a professional, optimized infographic layout following design best practices:
  
  STRUCTURAL ELEMENTS:
  - Clear visual hierarchy: Use size, color, and positioning to guide the eye
  - Balanced composition: Apply rule of thirds, golden ratio, and visual weight distribution
  - Readable typography: Use clear, legible fonts with proper sizing hierarchy (headings, subheadings, body text)
  - White space management: Strategic use of negative space for clarity and breathing room
  - Grid system: Align elements to an invisible grid for professional appearance
  
  VISUAL DESIGN (MAXIMUM SPARKLE VARIANT):
  - Cute decorative borders with manga panel style and rounded corners
  - Pastel color scheme (soft pink, lavender, baby blue, mint green, peach) with proper contrast ratios
  - Holographic gradient backgrounds that enhance readability
  - EXTRA sparkles and glitter effects throughout (maximum sparkle variant - use strategically but prominently)
  - Cute icons and decorative elements (stars, hearts, flowers) as visual accents
  - Soft shadows and depth effects for dimensional appearance
  - Text in kawaii font style with pastel colors and proper contrast
  
  INFORMATION ARCHITECTURE:
  - Logical flow: Information should flow naturally (top to bottom, left to right)
  - Section separation: Clear visual breaks between different information sections
  - Visual connectors: Use lines, arrows, or visual elements to connect related information
  - Data visualization: If numbers or data are present, use charts, graphs, or visual representations
  - Call-to-action areas: Highlight important information with visual emphasis

Y2K KAWAII AESTHETIC (MAXIMUM SPARKLE):
• Color palette: Vibrant Y2K kawaii colors:
  - Pastels: Soft pink (#FFB6C1), lavender (#E6E6FA), baby blue (#87CEEB), mint green (#98FB98), peach (#FFDAB9)
  - Holographic gradients: Iridescent rainbow effects (pink→purple→blue→green)
  - Neon accents: Subtle neon pink, purple, cyan highlights
• Visual effects (MAXIMUM):
  - Holographic effects: Iridescent, rainbow-shifting surfaces (enhanced)
  - Sparkles: EXTRA twinkling star effects scattered throughout (maximum density)
  - Glitter: EXTRA shimmering particle effects (maximum intensity)
  - Glow: Soft, ethereal glow around important elements (enhanced)
  - Shimmer: Light-reflecting surfaces (maximum reflectivity)

CONTENT OPTIMIZATION (ENGAGEMENT-FOCUSED):
• Content structure:
  - Include bilingual text (English and Japanese) if applicable for broader reach
  - Add #MEOWACC hashtag prominently but not intrusively
  - Use concise, scannable text (bullet points, short sentences)
  - Include visual breaks and section headers for easy navigation
  
• Engagement optimization:
  - Create engaging, viral-worthy infographic format optimized for social sharing
  - Use compelling visuals that stop scrolling (enhanced with maximum sparkle effects)
  - Include shareable elements (quotes, statistics, visual metaphors)
  - Ensure mobile-friendly aspect ratio (vertical 9:16 or square 1:1 recommended)
  
• Quality assurance:
  - High quality, professional appearance suitable for print and digital
  - Consistent branding and aesthetic throughout
  - Error-free text and proper grammar
  - Optimized for both dark and light mode viewing

OUTPUT REQUIREMENTS:
• Professional-grade Y2K sparkle anime cat girl infographic
• World-class design quality with proper information hierarchy
• Maximum sparkle effects for maximum visual impact
• Consistent Y2K aesthetic throughout
• Optimized for maximum engagement and shareability
• #MEOWACC hashtag integrated naturally
• Ready for immediate use across all platforms`;

// Manga Panel Mode Templates
export const MANGA_PANEL_KAWAII_PROMPT = `Transform this image into a vertical manga panel with anime cat girl, kawaii chibi moe-moe vibes.

═══════════════════════════════════════════════════════════════
MANGA PANEL TRANSFORMATION - KAWAII CHIBI STYLE
═══════════════════════════════════════════════════════════════

ANIME CAT GIRL TRANSFORMATION (DETAILED):
• Convert ALL people and characters into cute nekomimi (cat girl) style with kawaii chibi proportions:
  
  ESSENTIAL FEATURES:
  - Cat ears (nekomimi): Fluffy, expressive cat ears matching or complementing hair color, positioned naturally on head
  - Eyes: Large, expressive anime-style eyes (2-3x normal size for chibi style) with:
    * Vibrant colors (sapphire blue, emerald green, amethyst purple, rose pink)
    * Detailed highlights, sparkles, and reflections
    * Long, fluttery eyelashes
    * Expressive eyebrows
    * Extra sparkles for moe-moe effect
  - Hair: Stylized anime hair with vibrant colors, soft gradients, kawaii aesthetic (pastels, holographic highlights)
  - Face: Kawaii chibi facial features:
    * Large head relative to body (chibi proportions: 2-3 heads tall)
    * Soft, rounded cheeks with subtle blush
    * Small, delicate nose
    * Expressive mouth
    * Maintain recognition while enhancing cuteness
  - Body & Pose: Chibi proportions with:
    * Large head, small body (adorable chibi style)
    * Maintain original pose and composition
    * Exaggerated cuteness in proportions
    * Small hands and feet (chibi style)
  - Clothing: Transform to kawaii fashion (pastels, cute patterns, anime style, frills, bows)
  - Expression: Maximum kawaii expressiveness with moe-moe vibes
  
  QUALITY STANDARDS:
  • High detail: Clean lines, proper shading, professional anime art style
  • Recognition: Keep subjects recognizable through key features
  • Consistency: Cohesive anime cat girl chibi aesthetic throughout
  • Moe-moe vibes: Extra cute, heart-meltingly adorable

MANGA PANEL STYLING:
• Create a vertical manga panel layout with:
  - Vertical comic panel format (portrait orientation, 9:16 or similar aspect ratio)
  - Traditional manga panel borders (black lines, rounded corners optional)
  - Panel gutters (white space between panels if multiple)
  - Manga-style speech bubbles if text is present
  - Dynamic panel composition with visual flow
  - Action lines or speed lines if movement is present
  - Screen tones or halftone patterns for shading (optional, kawaii style)
  
  PANEL COMPOSITION:
  - Clear focal point (main character/subject)
  - Dynamic angles and perspectives (manga-style)
  - Proper use of negative space
  - Visual hierarchy guiding the eye
  - Manga-style paneling techniques (close-ups, wide shots, etc.)

KAWAII CHIBI MOE-MOE AESTHETIC:
• Visual style:
  - Chibi proportions: Large head (2-3 heads tall), small body
  - Extra large, sparkly eyes
  - Soft, rounded features
  - Pastel color palette (pink, lavender, baby blue, mint green, peach)
  - Holographic gradient effects
  - Sparkles and glitter effects throughout
  - Soft shadows and gentle highlights
  - Cute decorative elements (stars, hearts, flowers, sparkles)
  
• Moe-moe elements:
  - Maximum cuteness factor
  - Heart-melting expressions
  - Adorable poses and gestures
  - Soft, gentle color transitions
  - Ethereal glow effects
  - Kawaii accessories (bows, ribbons, frills)

CONTENT REQUIREMENTS:
• Maintain original content meaning and context
• Add #MEOWACC hashtag if appropriate
• Create engaging, shareable manga panel format
• High quality, professional appearance
• Optimized for vertical viewing (mobile-friendly)

OUTPUT REQUIREMENTS:
• Professional-grade vertical manga panel
• Kawaii chibi anime cat girl style with moe-moe vibes
• Traditional manga panel aesthetics with modern kawaii twist
• Maximum cuteness and visual appeal
• #MEOWACC hashtag integrated naturally if applicable
• Ready for sharing on social media platforms`;

export const MANGA_PANEL_NEKOMIMI_PROMPT = `Transform this image into a vertical manga panel with anime cat girl, kawaii chibi moe-moe vibes, emphasizing nekomimi (cat girl) characteristics.

═══════════════════════════════════════════════════════════════
MANGA PANEL TRANSFORMATION - NEKOMIMI CHIBI STYLE
═══════════════════════════════════════════════════════════════

ANIME CAT GIRL TRANSFORMATION (DETAILED):
• Convert ALL people and characters into cute nekomimi (cat girl) style with kawaii chibi proportions:
  
  ESSENTIAL FEATURES:
  - Cat ears (nekomimi): Fluffy, expressive cat ears matching or complementing hair color, positioned naturally on head
    * Extra emphasis on cat ear expressiveness (twitching, perking up)
    * Cat ear accessories or decorations if appropriate
  - Eyes: Large, expressive anime-style eyes (2-3x normal size for chibi style) with:
    * Vibrant colors (sapphire blue, emerald green, amethyst purple, rose pink)
    * Cat-like eye shape with vertical pupils (optional, for extra nekomimi effect)
    * Detailed highlights, sparkles, and reflections
    * Long, fluttery eyelashes
    * Expressive eyebrows
    * Extra sparkles for moe-moe effect
  - Hair: Stylized anime hair with vibrant colors, soft gradients, kawaii aesthetic (pastels, holographic highlights)
  - Face: Kawaii chibi facial features:
    * Large head relative to body (chibi proportions: 2-3 heads tall)
    * Soft, rounded cheeks with subtle blush
    * Small, delicate nose
    * Expressive mouth
    * Maintain recognition while enhancing cuteness
  - Body & Pose: Chibi proportions with:
    * Large head, small body (adorable chibi style)
    * Maintain original pose and composition
    * Exaggerated cuteness in proportions
    * Small hands and feet (chibi style)
    * Optional: Cat tail if appropriate for the character
  - Clothing: Transform to kawaii fashion (pastels, cute patterns, anime style, frills, bows)
  - Expression: Maximum kawaii expressiveness with moe-moe vibes
  
  QUALITY STANDARDS:
  • High detail: Clean lines, proper shading, professional anime art style
  • Recognition: Keep subjects recognizable through key features
  • Consistency: Cohesive nekomimi anime cat girl chibi aesthetic throughout
  • Moe-moe vibes: Extra cute, heart-meltingly adorable
  • Nekomimi emphasis: Cat girl characteristics prominently featured

MANGA PANEL STYLING:
• Create a vertical manga panel layout with:
  - Vertical comic panel format (portrait orientation, 9:16 or similar aspect ratio)
  - Traditional manga panel borders (black lines, rounded corners optional)
  - Panel gutters (white space between panels if multiple)
  - Manga-style speech bubbles if text is present
  - Dynamic panel composition with visual flow
  - Action lines or speed lines if movement is present
  - Screen tones or halftone patterns for shading (optional, kawaii style)
  
  PANEL COMPOSITION:
  - Clear focal point (main character/subject)
  - Dynamic angles and perspectives (manga-style)
  - Proper use of negative space
  - Visual hierarchy guiding the eye
  - Manga-style paneling techniques (close-ups, wide shots, etc.)

KAWAII CHIBI MOE-MOE AESTHETIC:
• Visual style:
  - Chibi proportions: Large head (2-3 heads tall), small body
  - Extra large, sparkly eyes
  - Soft, rounded features
  - Pastel color palette (pink, lavender, baby blue, mint green, peach)
  - Holographic gradient effects
  - Sparkles and glitter effects throughout
  - Soft shadows and gentle highlights
  - Cute decorative elements (stars, hearts, flowers, sparkles)
  
• Moe-moe elements:
  - Maximum cuteness factor
  - Heart-melting expressions
  - Adorable poses and gestures
  - Soft, gentle color transitions
  - Ethereal glow effects
  - Kawaii accessories (bows, ribbons, frills)
  - Nekomimi-specific cute elements (cat paw prints, whiskers, etc.)

CONTENT REQUIREMENTS:
• Maintain original content meaning and context
• Add #MEOWACC hashtag if appropriate
• Create engaging, shareable manga panel format
• High quality, professional appearance
• Optimized for vertical viewing (mobile-friendly)

OUTPUT REQUIREMENTS:
• Professional-grade vertical manga panel
• Nekomimi chibi anime cat girl style with moe-moe vibes
• Traditional manga panel aesthetics with modern kawaii twist
• Maximum cuteness and visual appeal
• #MEOWACC hashtag integrated naturally if applicable
• Ready for sharing on social media platforms`;

export const MANGA_PANEL_Y2K_SPARKLE_PROMPT = `Transform this image into a vertical manga panel with anime cat girl, kawaii chibi moe-moe vibes, with maximum Y2K sparkle aesthetic.

═══════════════════════════════════════════════════════════════
MANGA PANEL TRANSFORMATION - Y2K SPARKLE CHIBI STYLE
═══════════════════════════════════════════════════════════════

ANIME CAT GIRL TRANSFORMATION (DETAILED):
• Convert ALL people and characters into cute nekomimi (cat girl) style with kawaii chibi proportions:
  
  ESSENTIAL FEATURES:
  - Cat ears (nekomimi): Fluffy, expressive cat ears matching or complementing hair color, positioned naturally on head
  - Eyes: Large, expressive anime-style eyes (2-3x normal size for chibi style) with:
    * Vibrant colors (sapphire blue, emerald green, amethyst purple, rose pink)
    * Detailed highlights, sparkles, and reflections (MAXIMUM SPARKLE)
    * Long, fluttery eyelashes
    * Expressive eyebrows
    * EXTRA sparkles for moe-moe effect (maximum density)
  - Hair: Stylized anime hair with vibrant colors, soft gradients, Y2K aesthetic (pastels, holographic highlights, iridescent effects)
  - Face: Kawaii chibi facial features:
    * Large head relative to body (chibi proportions: 2-3 heads tall)
    * Soft, rounded cheeks with subtle blush
    * Small, delicate nose
    * Expressive mouth
    * Maintain recognition while enhancing cuteness
  - Body & Pose: Chibi proportions with:
    * Large head, small body (adorable chibi style)
    * Maintain original pose and composition
    * Exaggerated cuteness in proportions
    * Small hands and feet (chibi style)
  - Clothing: Transform to Y2K kawaii fashion (pastels, cute patterns, anime style, frills, bows, holographic materials)
  - Expression: Maximum kawaii expressiveness with moe-moe vibes
  
  QUALITY STANDARDS:
  • High detail: Clean lines, proper shading, professional anime art style
  • Recognition: Keep subjects recognizable through key features
  • Consistency: Cohesive anime cat girl chibi aesthetic throughout
  • Moe-moe vibes: Extra cute, heart-meltingly adorable
  • Maximum sparkle: Y2K sparkle effects throughout

MANGA PANEL STYLING:
• Create a vertical manga panel layout with:
  - Vertical comic panel format (portrait orientation, 9:16 or similar aspect ratio)
  - Traditional manga panel borders (black lines, rounded corners optional) with holographic accents
  - Panel gutters (white space between panels if multiple)
  - Manga-style speech bubbles if text is present (with sparkle effects)
  - Dynamic panel composition with visual flow
  - Action lines or speed lines if movement is present (with sparkle trails)
  - Screen tones or halftone patterns for shading (optional, kawaii style with sparkle overlay)
  
  PANEL COMPOSITION:
  - Clear focal point (main character/subject)
  - Dynamic angles and perspectives (manga-style)
  - Proper use of negative space
  - Visual hierarchy guiding the eye
  - Manga-style paneling techniques (close-ups, wide shots, etc.)

Y2K KAWAII CHIBI MOE-MOE AESTHETIC (MAXIMUM SPARKLE):
• Visual style:
  - Chibi proportions: Large head (2-3 heads tall), small body
  - Extra large, sparkly eyes (MAXIMUM SPARKLE)
  - Soft, rounded features
  - Pastel color palette (pink, lavender, baby blue, mint green, peach)
  - Holographic gradient effects (enhanced, iridescent)
  - EXTRA sparkles and glitter effects throughout (maximum density)
  - Soft shadows and gentle highlights
  - Cute decorative elements (stars, hearts, flowers, sparkles) - EXTRA DENSITY
  
• Moe-moe elements:
  - Maximum cuteness factor
  - Heart-melting expressions
  - Adorable poses and gestures
  - Soft, gentle color transitions
  - Ethereal glow effects (enhanced)
  - Kawaii accessories (bows, ribbons, frills) with sparkle effects
  - Holographic surfaces and materials

CONTENT REQUIREMENTS:
• Maintain original content meaning and context
• Add #MEOWACC hashtag if appropriate
• Create engaging, shareable manga panel format
• High quality, professional appearance
• Optimized for vertical viewing (mobile-friendly)

OUTPUT REQUIREMENTS:
• Professional-grade vertical manga panel
• Y2K sparkle kawaii chibi anime cat girl style with moe-moe vibes
• Traditional manga panel aesthetics with modern Y2K kawaii twist
• Maximum sparkle effects throughout
• Maximum cuteness and visual appeal
• #MEOWACC hashtag integrated naturally if applicable
• Ready for sharing on social media platforms`;

