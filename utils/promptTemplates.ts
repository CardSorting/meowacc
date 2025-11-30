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
• Embedded images/photos within the post: Transform to anime cat girl style
• Profile pictures: Stylize while keeping them recognizable
• Background images: Apply Y2K kawaii aesthetic
• DO NOT transform: UI elements, text, buttons, icons, or interface components

STYLIZATION RULES (NON-STRUCTURAL CHANGES ONLY):
• UI colors: Apply pastel Y2K kawaii color palette to buttons and icons
• Effects: Add holographic gradients, sparkles, and glitter to UI elements
• Visual enhancements: Add subtle effects without changing structure
• Maintain functionality: All UI elements must still look like their original purpose

QUALITY ASSURANCE CHECKLIST:
✓ All text is identical to original (character-by-character verification)
✓ UI structure is preserved (layout, positions, spacing)
✓ Platform is still clearly recognizable
✓ Result looks like an authentic social media post screencap
✓ Transformed images are in anime cat girl style
✓ Y2K kawaii aesthetic is applied appropriately
✓ Overall composition maintains screenshot aesthetic`;

export const REGULAR_IMAGE_ENHANCEMENT_PROMPT = `Transform this image into a kawaii anime cat girl meme with Y2K aesthetic and social media post framing.

═══════════════════════════════════════════════════════════════
TRANSFORMATION REQUIREMENTS
═══════════════════════════════════════════════════════════════

ANIME CAT GIRL TRANSFORMATION:
• Convert main subject to cute nekomimi (cat girl) style
• Add cat ears that match hair color naturally
• Large expressive anime-style eyes
• Kawaii facial features while maintaining subject recognition
• Maintain pose and composition from original

SOCIAL MEDIA POST FRAMING:
• Create authentic social media post container (Twitter/X or Instagram style)
• Add profile header with avatar, username, and handle
• Include engagement buttons (heart, comment, share) with realistic metrics
• Add timestamp and platform UI elements
• Use authentic platform color scheme and layout

Y2K KAWAII AESTHETIC:
• Pastel color palette: pink, purple, blue, yellow gradients
• Holographic effects on UI elements and backgrounds
• Sparkles and glitter accents throughout
• Manga panel style borders and effects
• Cute, vibrant, eye-catching design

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
   • Embedded images/photos: Transform into cute anime cat girl (nekomimi) style
   • Profile pictures: Stylize while keeping them recognizable
   • Background images: Apply Y2K kawaii aesthetic
   • DO NOT transform: UI elements, text, buttons, icons, or interface components

4. UI STYLIZATION (NON-STRUCTURAL CHANGES ONLY):
   • Colors: Apply Y2K kawaii pastel palette (pink, purple, blue, yellow) to UI elements
   • Effects: Add holographic gradients, sparkles, and glitter to buttons and icons
   • Visual enhancements: Add subtle effects without changing structure or positions
   • Recognition: Keep UI elements clearly recognizable as their original purpose

5. COMPOSITION & QUALITY:
   • Result MUST still clearly look like a social media post screencap
   • Maintain the overall frame and boundaries
   • Preserve the "screenshot" aesthetic
   • Platform must remain clearly identifiable
   • High quality output with professional appearance

OUTPUT: High-quality social media post screencap with transformed visuals, preserved text, and Y2K kawaii UI styling.`;

export const REGULAR_IMAGE_DEFAULT_PROMPT = `Transform this image into a kawaii anime cat girl meme with Y2K aesthetic and social media post framing.

═══════════════════════════════════════════════════════════════
TRANSFORMATION REQUIREMENTS
═══════════════════════════════════════════════════════════════

1. SUBJECT TRANSFORMATION:
   • Convert main subject into a cute Anime Cat Girl (Nekomimi)
   • Add cat ears (nekomimi) that match hair color naturally
   • Large expressive anime-style eyes
   • Kawaii facial features while maintaining subject recognition
   • Preserve pose and composition from original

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

4. Y2K KAWAI AESTHETIC:
   • Pastel color palette: pink, purple, blue, yellow gradients
   • Holographic effects on UI elements and backgrounds
   • Sparkles and glitter accents throughout
   • Manga panel style borders and effects
   • Cute, vibrant, eye-catching design

5. QUALITY REQUIREMENTS:
   • Super cute and captivating
   • Viral social media post format
   • High quality, professional appearance
   • Ready for sharing and engagement

OUTPUT: High-quality kawaii anime cat girl meme in social media post format with Y2K aesthetic.`;

export const SOCIAL_MEDIA_ENHANCEMENT_NOTE = `
═══════════════════════════════════════════════════════════════
IMPORTANT: SOCIAL MEDIA POST DETECTED
═══════════════════════════════════════════════════════════════
This is a social media post screencap. You MUST:
• Preserve ALL original text exactly (character-by-character)
• Maintain UI structure and element positions
• Only transform embedded images/photos, not UI or text
• Keep the result recognizable as a social media post`;

export const REGULAR_IMAGE_ENHANCEMENT_NOTE = `
Transform the main subject into a cute anime cat girl (nekomimi) style and create a social media post frame around it.`;

