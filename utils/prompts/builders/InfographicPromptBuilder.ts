/**
 * Infographic Prompt Builder
 * Builds prompts for infographic transformations
 */

import { BasePromptBuilder } from './BasePromptBuilder';
import { InfographicVariant, InfographicIntensity } from '../../../components/ModeSelector';
import { StyleFactory } from '../styles/factory';

export class InfographicPromptBuilder extends BasePromptBuilder {
  private variant: InfographicVariant;
  private intensity: InfographicIntensity;

  constructor(variant: InfographicVariant = 'kawaii', intensity: InfographicIntensity = 1) {
    super();
    this.variant = variant;
    this.intensity = intensity;
  }

  build(): string {
    this.addHeader();
    this.addTransformationSection();
    // Add character quality section for Level 2 before layout
    if (this.intensity === 2) {
      this.addCharacterQualitySection();
    }
    this.addLayoutSection();
    this.addAestheticSection();
    this.addContentSection();
    this.addOutputSection();
    return this.combineSections();
  }

  private addHeader(): void {
    const variantName = this.getVariantName();
    const qualityNote = this.intensity === 2 
      ? '\n\n⚠️ CRITICAL: All characters must be drawn with PROFESSIONAL ANATOMY - NO distortion, NO warped features, NO broken anatomy. Maintain proper proportions even in chaotic scenes!'
      : '';
    
    const levelNote = this.intensity === 1
      ? '\n\n📚 LEVEL 1: Transform into a CHILDREN\'S SCHOOLROOM EDUCATIONAL POSTER - Pastel colors, chibi characters, kawaii vibes. Make corporate data easy to understand for average people with friendly, approachable visuals!\n\n🎓 CLASSROOM POSTER FORMAT REQUIRED: Must include Learning Objectives, Vocabulary Section, Main Content with Visual Aids, Examples, and Summary/Review sections - exactly like educational posters found in elementary school classrooms!'
      : '';
    
    this.addSection(`Transform this image into a professional, world-class ${variantName} anime cat girl infographic with Y2K aesthetic optimized for maximum engagement and visual appeal.${levelNote}${qualityNote}

═══════════════════════════════════════════════════════════════
INFOGRAPHIC TRANSFORMATION - ${variantName.toUpperCase()} VARIANT
${this.intensity === 1 ? 'LEVEL 1: CHILDREN\'S EDUCATIONAL POSTER STYLE' : ''}
${this.intensity === 2 ? 'LEVEL 2: EXTREME CHAOTIC CORPORATE × GYARU CAT GIRL' : ''}
═══════════════════════════════════════════════════════════════`);
  }

  private getVariantName(): string {
    switch (this.variant) {
      case 'kawaii':
        return 'kawaii';
      case 'nekomimi':
        return 'nekomimi';
      case 'y2k-sparkle':
        return 'Y2K sparkle';
      default:
        return 'kawaii';
    }
  }

  private addTransformationSection(): void {
    const transformation = StyleFactory.getTransformation(this.variant);
    this.addSection(transformation);
  }

  private addCharacterQualitySection(): void {
    this.addSection(`═══════════════════════════════════════════════════════════════
⚠️ CRITICAL: CHARACTER QUALITY REQUIREMENTS ⚠️
═══════════════════════════════════════════════════════════════

ALL CHARACTERS MUST BE DRAWN WITH PROFESSIONAL QUALITY - NO DISTORTION ALLOWED:

ANATOMY REQUIREMENTS:
• PROPER HUMAN PROPORTIONS: All characters must have correct body proportions
  - Head size relative to body: Realistic anime proportions (not oversized or undersized)
  - Body structure: Proper torso length, correct limb proportions, natural body curves
  - NO distortion: No stretched limbs, no compressed bodies, no warped torsos
  - NO artifacts: No broken anatomy, no impossible poses, no structural errors

FACE QUALITY REQUIREMENTS:
• WELL-STRUCTURED FACES: All facial features must be properly placed
  - Eyes: Correct size and placement, proper spacing between eyes
  - Nose: Proper size and position, correctly placed on face
  - Mouth: Correct size and position, aligned with nose and eyes
  - Face shape: Proper facial structure, correct proportions
  - NO warped features: No stretched eyes, no distorted mouths, no misaligned features
  - NO broken faces: All facial features must be complete and properly drawn

HAND QUALITY REQUIREMENTS:
• PROPERLY DRAWN HANDS: All hands must be correctly structured
  - Finger count: Exactly 5 fingers per hand (including thumb)
  - Hand structure: Proper palm, correct finger lengths, natural hand shape
  - NO distorted hands: No missing fingers, no extra fingers, no warped hands
  - NO broken hands: All hands must be complete and anatomically correct

PERSPECTIVE REQUIREMENTS:
• CORRECT PERSPECTIVE: All characters must be drawn in proper perspective
  - Body parts: No stretched or compressed body parts due to perspective errors
  - Poses: Dynamic poses are fine, but anatomy must remain correct
  - Positioning: Characters must look stable and well-positioned in the scene
  - NO perspective distortion: No warped bodies due to incorrect perspective

ART QUALITY REQUIREMENTS:
• PROFESSIONAL RENDERING: High-quality anime/manga art style
  - Clean lines: Well-defined character outlines, no messy or broken lines
  - Proper shading: Appropriate shading for depth and dimension
  - Polished appearance: Professional art quality suitable for publication
  - Consistent style: All characters drawn in the same art style

CONSISTENCY REQUIREMENTS:
• CHARACTER CONSISTENCY: Each character must maintain appearance throughout
  - Same proportions: Character proportions must remain consistent
  - Same features: Facial features must remain consistent
  - Same style: Art style must remain consistent for each character

ABSOLUTE PROHIBITIONS:
❌ NO distorted faces or warped facial features
❌ NO stretched or compressed body parts
❌ NO broken anatomy or impossible poses
❌ NO missing or extra fingers on hands
❌ NO warped or distorted characters
❌ NO perspective errors causing distortion
❌ NO broken or incomplete character features

═══════════════════════════════════════════════════════════════
REMEMBER: Chaotic and fun is GOOD, but distorted characters are BAD
Maintain professional art quality even in the most chaotic scenes!
═══════════════════════════════════════════════════════════════`);
  }

  private addLayoutSection(): void {
    if (this.intensity === 1) {
      // Level 1: Children's Educational Poster - Easy to understand, corporate meets data
      this.addSection(`  INFOGRAPHIC LAYOUT & DESIGN (LEVEL 1: CHILDREN'S SCHOOLROOM EDUCATIONAL POSTER):
• CRITICAL: Transform this into a CHILDREN'S SCHOOLROOM EDUCATIONAL POSTER that makes data easy to understand for average people
• Create a friendly, educational infographic that explains corporate/business data like a poster you'd hang on a classroom wall
• Style: Pastel colors, chibi characters, kawaii vibes - exactly like educational posters found in elementary school classrooms
• Educational poster format: Large, clear, colorful, with learning-focused design elements
• Corporate meets data theme: Business information presented in a way that makes sense for everyday people, like teaching kids about the world
• MUST INCLUDE traditional classroom poster elements:
  - Learning Objectives section: "What You'll Learn Today" or "Learning Goals" at the top
  - Vocabulary/Key Terms section: Important words defined in simple language
  - Main Content sections: Organized, numbered, with clear headings
  - Visual Examples: Every concept illustrated with characters or icons
  - Review/Summary section: "Remember These Key Points" or "What We Learned" at the bottom
  - Quiz/Check Your Understanding: Optional questions or "Can you find?" activities
  
  CHILDREN'S SCHOOLROOM EDUCATIONAL POSTER AESTHETIC:
  - Pastel color palette: Soft pink, baby blue, lavender, mint green, peach, butter yellow (like classroom posters)
  - Chibi character style: Cute, simplified characters with large heads and expressive faces (like children's book illustrations)
  - Kawaii vibes: Everything should be cute, friendly, and approachable (like educational materials for kids)
  - Educational poster format: Large format, clear sections, bold headings, like posters in elementary school classrooms
  - Learning-focused design: 
    * Clear title at the top (like "Let's Learn About..." or "Understanding...")
    * Numbered sections or steps (like "Step 1:", "Step 2:")
    * Key facts highlighted in boxes or callouts
    * Fun facts or "Did you know?" sections
    * Visual learning aids throughout
  - Friendly and welcoming: No intimidating corporate jargon, just clear, simple explanations
  - Classroom poster elements:
    * Border decorations (stars, hearts, educational icons)
    * Section headers with cute illustrations
    * Visual separators between topics
    * Large, readable text suitable for classroom viewing
    * Colorful backgrounds that don't distract from content
  
  DATA VISUALIZATION FOR EVERYONE (EDUCATIONAL POSTER TECHNIQUES):
  - Simplify complex data into easy-to-understand visuals with clear labels (like educational charts)
  - Use simple charts and graphs: Bar charts with cute icons, pie charts with faces, line graphs with characters
  - Educational chart style:
    * Large, clear labels on all charts (with friendly fonts)
    * Color-coded sections with legends (with simple explanations)
    * Simple, bold numbers that are easy to read (with context)
    * Visual aids that help understanding (arrows, labels, examples)
    * Chart titles that explain what the chart shows (like "This chart shows...")
    * Units clearly labeled (dollars, people, time, etc.)
    * Comparison helpers (like "This is bigger than..." or "This equals...")
  - Visual metaphors: Use familiar objects to explain data (like teaching aids)
    * Growth = Growing plants or trees (with labels like "Growing Up!")
    * Profits = Piles of coins or happy characters (with labels like "Success!")
    * Losses = Sad characters or empty containers (with labels like "Needs Improvement")
    * Comparisons = Side-by-side scenes with characters (with labels like "Before vs After")
    * Percentages = Filled containers or progress bars with faces (with labels like "How Much?")
  - Break down numbers into relatable concepts (educational comparisons):
    * Large numbers: "That's like 100 elephants!" or "Enough to fill 10 swimming pools!" (with illustrations)
    * Money: "That's like buying 1,000 ice creams!" or "Enough for a trip around the world!" (with visual examples)
    * Time: "That's like watching 50 movies!" or "As long as 100 school days!" (with calendar illustrations)
  - Use icons and illustrations: Replace abstract numbers with visual icons (coins, stars, hearts, etc.) - like picture dictionaries
  - Make statistics visual and engaging (educational storytelling):
    * Show trends with character journeys or paths (like story timelines)
    * Display comparisons with character battles or competitions (like "Which is bigger?")
    * Illustrate processes with step-by-step character actions (like "How it works")
    * Present data through mini-scenes or story moments (like picture books)
  - Educational callouts:
    * "Fun Fact!" boxes with interesting information
    * "Remember!" boxes with key points
    * "Try This!" sections with interactive elements
    * "Did You Know?" facts scattered throughout
  - Color coding: Use consistent colors to represent different data categories (like color-coded learning materials)
  - Size relationships: Make important numbers visually larger, less important ones smaller (like emphasis in textbooks)
  - Learning aids:
    * Arrows pointing to important information
    * Numbered steps for processes
    * Highlighted key terms
    * Visual examples for every concept
  
  CORPORATE DATA MADE ACCESSIBLE (EDUCATIONAL APPROACH):
  - Transform business jargon into plain language (like explaining to children)
  - Explain what the data means in everyday terms (simple, clear explanations)
  - Use corporate setting elements (offices, meetings, charts) but make them cute and chibi-style (like children's book illustrations)
  - Add chibi cat girls (nekomimi) as friendly teachers or guides explaining the data (like educational mascots)
  - Show data through relatable scenarios: "Imagine if your piggy bank had this much money..." (like teaching examples)
  - Make business concepts visual: Show growth as a growing plant, profits as happy characters, etc. (like visual learning)
  - Educational framing:
    * Frame data as lessons: "Let's learn about..." or "Today we'll discover..."
    * Use question format: "What does this mean?" or "How much is that?"
    * Create learning moments: "Did you know?" or "Here's something interesting..."
    * Add context: "This is important because..." or "This helps us understand..."
  - Teaching elements:
    * Clear explanations for every concept
    * Examples that children can relate to
    * Visual aids for every piece of information
    * Summary sections that reinforce learning
  
  CHIBI CHARACTERS AND MASCOTS (EDUCATIONAL POSTER STYLE):
  - Add chibi cat girl characters (nekomimi) as friendly teachers, guides, and educational mascots
  - Chibi style: Large heads (2-3x normal size), big expressive eyes (taking up 1/3 of face), cute simplified bodies (like children's book characters)
  - Character roles: Each character can have a specific educational role:
    * Teacher character: Explains concepts and guides learning
    * Student character: Asks questions and learns alongside the viewer
    * Guide character: Points to important information
    * Cheerleader character: Celebrates learning and achievements
  - Character expressions: Happy, excited, curious, helpful - always positive and encouraging (like friendly teachers)
  - Character actions: 
    * Pointing to data with speech bubbles explaining concepts
    * Holding up charts or educational materials
    * Celebrating numbers with encouraging expressions
    * Explaining concepts with helpful gestures
    * Reading from books or pointing at boards
  - Character placement: Position characters strategically to guide the eye through the information (like educational guides)
  - Character consistency: Each character should have distinct features (hair color, outfit, accessories) but maintain chibi proportions
  - Educational character interactions:
    * Teacher character explaining to student character
    * Characters working together to understand data
    * Characters pointing to different sections
    * Characters celebrating learning moments
  - Use characters to make data storytelling: "Meet our teacher who will explain..." or "Let's learn together with our friends!"
  - Characters can hold charts, point to graphs, celebrate good numbers, or act out educational scenarios
  - Multiple characters: Use 2-4 chibi characters throughout to create a friendly, classroom-like scene
  - Character speech bubbles: 
    * Educational explanations: "This means..." or "Let's see..."
    * Encouraging words: "Great job!" or "You're learning!"
    * Questions: "Can you see?" or "What do you think?"
  
  VISUAL ELEMENTS (EDUCATIONAL POSTER STYLE):
  - Soft pastel backgrounds: Gentle gradients (pink to lavender, blue to mint, peach to yellow) - like classroom posters
  - Cute decorative borders: Rounded corners, soft shadows, pastel-colored frames with educational decorations
  - Decorative accents: Small stars, hearts, sparkles, flowers, clouds strategically placed (like classroom decorations)
  - ${this.variant === 'y2k-sparkle' ? 'Extra sparkles used strategically to add magic and wonder - sparkles around important data points and learning moments' : 'Minimal sparkles used as cute accents - sparkles near characters, key numbers, and educational highlights'}
  - Icons and illustrations: Custom icons for every data point (coins for money, clocks for time, people for population, etc.) - like picture dictionaries
  - Educational visual connectors: 
    * Arrows: Cute, rounded arrows pointing to important information (like "Look here!")
    * Lines: Soft, curved lines connecting related data (like "These go together")
    * Paths: Dotted or dashed paths showing progression or flow (like "Follow the path")
    * Speech bubbles: Characters explaining data in friendly speech bubbles (like teacher explanations)
    * Numbered steps: Clear step indicators (1, 2, 3...) for processes
  - Educational typography: 
    * Clear, readable fonts (rounded, friendly sans-serif - like children's books)
    * Pastel colors for text (soft pink, lavender, blue)
    * Size hierarchy: Large numbers for emphasis, smaller text for details
    * Bold important words, regular for explanations
    * Headings: Large, bold section titles (like "What is...?" or "Let's Learn About...")
    * Labels: Clear labels on all charts, graphs, and illustrations
  - Educational section dividers: 
    * Cute cloud shapes with section titles
    * Wavy lines with educational icons
    * Character borders between sections
    * Color-coded sections for different topics
  - Background patterns: Subtle polka dots, stripes, or geometric patterns in pastel colors (like educational materials)
  - Educational callout boxes (CLASSROOM POSTER STYLE):
    * "Fun Fact!" boxes with interesting information and cute icons
    * "Remember!" boxes with key points and visual reminders
    * "Key Term" boxes with simple definitions and illustrations
    * "Example" boxes with visual examples and character demonstrations
    * "Did You Know?" boxes with fascinating information
    * "Important!" boxes highlighting critical information
    * "Let's Practice!" boxes with interactive learning elements
    * "Quick Check!" boxes with simple questions or activities
    * All callout boxes should have pastel borders, rounded corners, and friendly fonts
  - Depth and layering: Soft shadows and layering to create visual depth without overwhelming (like layered learning materials)
  
  INFORMATION ARCHITECTURE (EDUCATIONAL POSTER COMPOSITION):
  - Clear, logical flow: Information should be easy to follow (like educational materials)
    * Top to bottom: Most important info at top (like poster title), details below
    * Left to right: Natural reading flow for Western audiences (like reading a book)
    * Z-pattern: Eye follows Z-shape through the poster (like scanning educational content)
  - Educational structure (CLASSROOM POSTER FORMAT):
    * Title section: Large, clear title at the top (like "Understanding Business Data" or "Let's Learn About...")
    * Learning Objectives: "What You'll Learn Today" or "Learning Goals" box with 3-5 clear learning objectives
    * Introduction: Brief overview explaining why this topic matters (like "Why is this important?")
    * Vocabulary/Key Terms: "Important Words to Know" section with simple definitions and illustrations
    * Main content: Organized sections with clear headings and subheadings (like textbook chapters)
      - Each section should have a clear heading
      - Numbered steps or bullet points for easy following
      - Visual examples for every concept
      - Chibi character guides explaining each section
    * Visual Learning Aids: Charts, graphs, illustrations, and diagrams throughout
    * Examples and Practice: "Let's See an Example" or "Try This" sections with visual demonstrations
    * Review/Summary: "Remember These Key Points" or "What We Learned" section at the bottom with main takeaways
    * Optional Quiz/Check: "Can you find?" or "Quick Check" questions to reinforce learning
  - Section breaks: Use visual separators between different topics (like textbook chapters)
    * Cloud shapes with section titles
    * Wavy lines with educational icons
    * Character borders between sections
    * Color changes between sections (like color-coded chapters)
    * Spacing and white space to separate topics
  - Visual hierarchy: Important information should stand out (like emphasis in textbooks)
    * Size: Larger text/numbers for important data
    * Color: Brighter colors for key information
    * Position: Important info in prominent positions
    * Emphasis: Characters pointing to or highlighting key data
    * Callout boxes: Important facts in highlighted boxes
  - Step-by-step explanations: Break complex data into simple steps (like educational instructions)
    * Numbered steps with chibi characters (like "Step 1:", "Step 2:")
    * Visual progression showing how data relates
    * Clear sequence from start to finish
    * "How it works" sections with numbered illustrations
  - Educational elements:
    * Key terms highlighted or in boxes
    * Examples for every concept
    * Visual aids for every piece of information
    * Summary sections that reinforce learning
  - All original data must be present, just explained in simpler, more visual ways
  - Make it scannable: People should be able to quickly understand the main points (like educational posters)
    * Headlines and subheadings for quick scanning
    * Visual icons that summarize information
    * Color coding for different data types
    * "Quick Facts" or "Key Points" sections
  - Layout composition (educational poster design):
    * Rule of thirds: Place important elements at intersection points
    * Balance: Distribute visual weight evenly
    * Focal points: Create clear focal points for key data (like main learning objectives)
    * Grouping: Group related information together visually (like topic clusters)
    * White space: Use white space strategically to prevent overwhelm (like well-designed educational materials)`);
    } else {
      // Level 2: Balanced chaotic corporate-meets-gyaru cat girl transformation (improved with Level 1 structure)
      this.addSection(`INFOGRAPHIC LAYOUT & DESIGN (LEVEL 2: BALANCED CHAOTIC CORPORATE × GYARU CAT GIRL TRANSFORMATION):
• CRITICAL: Transform the data into a FUN, ENGAGING SCENE of corporate meeting meets gyaru cat girls
• Create a well-composed, organized storyboard where corporate data is presented through gyaru fashion and nekomimi cat girls
• This should be CHAOTIC and FUN but WELL-ORGANIZED - present data through this wild corporate/gyaru/cat girl mashup with clear structure:
  
  THE CORPORATE × GYARU SCENE (BALANCED COMPOSITION):
  - Transform the entire infographic into a FUN CORPORATE MEETING SCENE with clear organization
  - Picture a well-designed corporate boardroom or office space filled with GYARU CAT GIRLS (nekomimi)
  - Gyaru style: Tanned skin, dramatic makeup, flashy fashion, platform shoes, bleached hair, super glamorous
  - Cat girls (nekomimi) with fluffy cat ears, tails, and kawaii features
  - Corporate setting: Boardroom tables, presentation screens, charts on walls, business attire mixed with gyaru fashion
  - FUN ELEMENTS: Papers strategically placed, sparkles used purposefully, dramatic poses, expressive faces, energetic but organized
  - Balanced composition: Chaotic energy but with clear visual hierarchy and organization
  - Scene structure: Well-composed panels or sections, not just random chaos
  
  STORYBOARD TRANSFORMATION (BALANCED STRUCTURE):
  - Recreate as a well-organized manga/comic storyboard showing a FUN CORPORATE MEETING
  - Multiple panels showing different "scenes" of the meeting with clear organization
  - Panel layout: Use clear panel borders, consistent sizing, logical flow
  - Gyaru cat girls presenting data, discussing statistics, dramatically reacting to numbers
  - Speech bubbles: Corporate jargon mixed with gyaru slang and cat puns, clearly readable
  - Thought bubbles: Showing their reactions to the data, positioned clearly
  - Dynamic action lines: Used strategically to guide the eye, not overwhelming
  - Speed lines and dramatic effects: Applied purposefully to enhance key moments
  - Panels showing different aspects of the data as different "meeting moments"
  - Visual flow: Panels arranged in logical sequence (top to bottom, left to right, or Z-pattern)
  - Panel composition: Each panel has clear focal point and purpose
  
  DATA VISUALIZATION FOR CORPORATE MEETING (DETAILED TECHNIQUES):
  - Present complex data through engaging meeting scenarios with clear visual storytelling
  - Use meeting-appropriate charts and graphs: Bar charts on presentation screens, pie charts on whiteboards, line graphs in documents
  - Visual metaphors through meeting moments: Use corporate scenarios to explain data
    * Growth = Characters celebrating with charts showing upward trends
    * Profits = Happy characters with coins, treasure, or success symbols
    * Losses = Concerned characters with downward arrows or empty containers
    * Comparisons = Characters debating or comparing data side-by-side
    * Percentages = Progress bars on screens or filled containers in presentations
  - Break down numbers into meeting-appropriate concepts:
    * Large numbers: "That's like 100 office buildings!" or "Enough to fill 10 conference rooms!"
    * Money: "That's like buying 1,000 laptops!" or "Enough for a company-wide vacation!"
    * Time: "That's like 50 work weeks!" or "As long as 100 quarterly reports!"
  - Use icons and illustrations: Replace abstract numbers with visual icons (coins, charts, graphs, documents, etc.)
  - Make statistics visual and engaging through meeting dynamics:
    * Show trends with character presentations or meeting progressions
    * Display comparisons with character debates or side-by-side presentations
    * Illustrate processes with step-by-step meeting discussions
    * Present data through meeting moments or presentation scenes
  - Color coding: Use consistent colors to represent different data categories (matching gyaru color palette)
  - Size relationships: Make important numbers visually larger on screens/signs, less important ones smaller
  
  CORPORATE DATA MADE ENGAGING:
  - Transform business jargon into engaging meeting dialogue
  - Explain what the data means through character interactions and reactions
  - Use corporate setting elements (offices, meetings, charts) with gyaru styling and decorations
  - Add gyaru cat girls (nekomimi) as presenters, discussants, or reactors to the data
  - Show data through meeting scenarios: "Imagine if our company had this much revenue..."
  - Make business concepts visual: Show growth through character celebrations, profits through success scenes, etc.
  
  GYARU CAT GIRL CHARACTERS (DETAILED):
  - Add gyaru cat girl characters (nekomimi) as data presenters, discussants, and reactors
  - Gyaru style: Tanned skin, dramatic makeup, flashy fashion, platform shoes, bleached hair, super glamorous
  - Cat features: Fluffy nekomimi ears, tails, sometimes paw gloves
  - Character roles: Each character can have a specific role (CEO presenter, data analyst, meeting participant, cheerleader)
  - Character expressions: Excited, shocked, confident, curious, dramatic - expressive and engaging
  - Character actions: Presenting data, pointing at charts, reacting to numbers, discussing statistics, celebrating results
  - Character placement: Position characters strategically to guide the eye through the information and create visual flow
  - Character consistency: Each character should have distinct features (hair color, outfit, accessories, gyaru style) but maintain proper proportions
  - Use characters to make data storytelling: "The CEO cat girl announced..." or "Our team discovered..."
  - Characters can hold charts, point to graphs, react dramatically to numbers, or present data in meetings
  - Multiple characters: Use 2-5 gyaru cat girl characters throughout to create an engaging, populated meeting scene
  - Character interactions: Characters can interact with each other (discussing, debating, celebrating) or with the data elements
  
  CRITICAL CHARACTER QUALITY REQUIREMENTS:
  - PROPER ANATOMY: All characters must have correct human proportions - no distortion, no stretched features
  - FACE QUALITY: Well-drawn faces with proper facial structure - eyes, nose, mouth in correct positions and sizes
  - BODY PROPORTIONS: Realistic anime-style proportions - no elongated limbs, no compressed bodies, no distorted torsos
  - HANDS AND FEET: Properly drawn hands with correct finger count and structure, feet in correct perspective
  - PERSPECTIVE: Characters drawn in correct perspective relative to the scene - no warped or distorted poses
  - CONSISTENCY: Each character maintains consistent appearance throughout the scene
  - PROFESSIONAL ART: High-quality anime/manga art style - clean lines, proper shading, professional rendering
  - NO DISTORTION: Absolutely NO distorted faces, NO stretched features, NO warped bodies, NO broken anatomy
  
  CHARACTER STYLING (DETAILED GYARU FASHION):
  - Dramatic poses: Hands on hips, pointing dramatically, shocked expressions, victory poses, dramatic gestures
  - Gyaru fashion details:
    * Hair: Bleached blonde, pink, purple, or colorful - often with extensions, curls, or waves
    * Makeup: Heavy eyeliner, false lashes, colored contacts, tanned skin, glossy lips
    * Clothing: Platform boots (5-10cm heels), mini skirts, crop tops, cardigans, lots of accessories
    * Accessories: Large earrings, multiple necklaces, bracelets, rings, hair clips, bags
    * Nails: Long, decorated nails with patterns or colors
  - Each character has distinct gyaru style:
    * Different hair colors: Blonde, pink, purple, blue, or multi-colored
    * Different fashion choices: Various combinations of gyaru fashion elements
    * Different personalities: Each character should have a unique look and vibe
  - Expressive but anatomically correct: Exaggerated expressions are fine, but anatomy must remain proper
  - Dynamic but stable: Poses can be dynamic and energetic, but characters must look stable and well-drawn
  - Character variety: Mix of different gyaru substyles (onee-gyaru, kogyaru, agejo, etc.)
  - Corporate elements: Some characters can mix gyaru fashion with business attire (gyaru blazer, gyaru business suit)
  
  CORPORATE × GYARU CHAOS (DETAILED SCENE COMPOSITION):
  - Corporate elements: 
    * Business suits mixed with gyaru fashion (gyaru blazers, business skirts with platform boots)
    * Boardroom tables with papers, laptops, coffee cups scattered chaotically
    * Presentation screens showing data charts with gyaru-style decorations
    * Whiteboards with data written in cute fonts with sparkles
    * Office chairs, some occupied, some knocked over
    * Corporate documents flying around or being dramatically held
  - Data charts and graphs displayed on:
    * Large presentation screens behind characters
    * Whiteboards with colorful markers
    * Laptops and tablets held by characters
    * Printed charts being waved around
    * Projection screens with animated data
  - Meeting room setting: 
    * Corporate boardroom with chairs, tables, but everything is CHAOTIC
    * Papers flying through the air
    * Coffee cups, pens, and office supplies scattered
    * Some characters standing, some sitting, some dramatically posing
    * Multiple presentation areas with different data being shown
  - Corporate jargon in speech bubbles: 
    * "Q4 results are in!" (said excitedly by gyaru cat girl)
    * "Our ROI is amazing!" (with sparkles and hearts)
    * "KPIs are through the roof!" (with dramatic gestures)
    * "Synergy achieved!" (with victory poses)
    * Mix corporate terms with gyaru slang and cat puns
  - Business presentations being given by dramatically posed gyaru cat girls:
    * One character pointing at a chart on screen
    * Another character holding up a graph
    * Characters reacting dramatically to data
    * Multiple characters discussing data in groups
  - Numbers and statistics shown as:
    * Props: Large number signs being held
    * Banners: Data displayed on colorful banners
    * Signs: Handwritten signs with cute fonts
    * Visual elements: Numbers integrated into the scene design
    * Speech bubbles: Numbers mentioned in dialogue
  
  VISUAL ELEMENTS (COMPREHENSIVE):
  - Vibrant gyaru backgrounds: Bold gradients (hot pink to purple, electric blue to cyan, gold to yellow)
  - Decorative borders: Rounded corners with gyaru patterns, dramatic shadows, colorful frames
  - Decorative accents: Stars, hearts, sparkles, flowers, geometric shapes strategically placed
  - ${this.variant === 'y2k-sparkle' ? 'Extra sparkles used strategically to add energy and excitement - sparkles around important data points and characters' : 'Heavy sparkles used purposefully as dramatic accents - sparkles near characters, key numbers, and focal areas'}
  - Icons and illustrations: Custom icons for every data point (charts for data, coins for money, clocks for time, people for teams, etc.)
  - Visual connectors: 
    * Arrows: Bold, dynamic arrows pointing to important information
    * Lines: Dramatic lines connecting related data (with sparkles or effects)
    * Paths: Action lines or speed lines showing progression or flow
    * Speech bubbles: Characters explaining data in engaging speech bubbles with gyaru styling
  - Bold typography: 
    * Clear, readable fonts (bold, flashy but legible)
    * Vibrant colors for text (hot pink, neon purple, electric blue, gold)
    * Size hierarchy: Large numbers for emphasis, smaller text for details
    * Bold important words, decorative effects for key data
  - Section dividers: Gyaru pattern borders, dramatic lines, or character groupings between sections
  - Background patterns: Gyaru patterns (zebra stripes, leopard print, stars, hearts) in vibrant colors
  - Depth and layering: Dramatic shadows, glows, and layering to create visual depth and energy
  
  BALANCED KAWAII × GYARU STYLING (ORGANIZED CHAOS):
  - Strategic chaos: Sparkles, glitter, stars, hearts, flowers used purposefully
    * Sparkles floating around characters and important data points (not everywhere randomly)
    * Glitter effects on clothing and accessories for emphasis
    * Stars highlighting key information
    * Hearts appearing near positive data to reinforce meaning
    * Flowers decorating borders and backgrounds strategically
  - Holographic gradients and rainbow effects:
    * Iridescent backgrounds that shift colors, used for sections or key areas
    * Rainbow gradients on clothing and accessories for visual interest
    * Holographic effects on presentation screens to draw attention
    * Prismatic light effects used to highlight important elements
  - ${this.variant === 'y2k-sparkle' ? 'MAXIMUM sparkle effects used strategically - sparkles on characters, data points, and key elements for emphasis!' : 'Heavy sparkle effects used purposefully - maximum glitter and shine on important characters, data points, and focal areas'}
  - Vibrant colors with balance: 
    * Hot pink, neon purple, electric blue, gold, silver - gyaru color palette
    * High saturation used strategically, balanced with neutral areas
    * Bold color combinations for emphasis, softer colors for backgrounds
    * Neon accents used to highlight important information
    * Color hierarchy: Brightest colors for most important data
  - Dramatic lighting effects (strategic):
    * Lens flares from presentation screens to draw attention
    * Glow effects around important data for emphasis
    * Dramatic shadows and highlights for depth
    * Spotlights on key characters and data points
    * Rim lighting on character edges for definition
  - Text in bold, flashy fonts (readable):
    * Decorative fonts with visual effects, but still readable
    * Outlined text with gradients for emphasis
    * Text with shadows and glows for visibility
    * Text integrated into design but clearly legible
    * Font hierarchy: Largest for most important data, smaller for details
  - Decorative borders with gyaru patterns (organized):
    * Zebra stripes on some elements for visual interest
    * Leopard print on backgrounds or accent areas
    * Stars and hearts as patterns in borders or dividers
    * Mix of patterns creating visual interest without overwhelming
    * Borders with pattern layers used to separate sections clearly
  
  DATA AS CORPORATE MEETING CHAOS (DETAILED DATA PRESENTATION):
  - Transform statistics into "meeting moments":
    * "The CEO cat girl announced that sales increased by..." (with dramatic reveal pose)
    * "Our marketing team discovered..." (with excited character reactions)
    * "The data shows incredible growth!" (with celebration scene)
    * Each statistic becomes a dramatic moment in the meeting
  - Present comparisons as "debates" between gyaru cat girls:
    * Two characters on opposite sides of a table
    * Each presenting their data with dramatic gestures
    * Visual comparison shown between them
    * Characters reacting to each other's data
  - Show timelines as "meeting agenda" or "presentation sequence":
    * Timeline displayed on presentation screen
    * Characters pointing to different time points
    * Meeting agenda shown with cute decorations
    * Sequence of events told through meeting moments
  - Make processes into "meeting discussions" or "corporate decisions":
    * Step-by-step process shown as meeting progression
    * Characters discussing each step
    * Decisions made through character interactions
    * Process flow shown through meeting dynamics
  - Charts and graphs shown on:
    * Presentation screens behind characters (large, visible)
    * Whiteboards with colorful markers and decorations
    * Laptops and tablets held by characters
    * Printed charts being dramatically displayed
    * Projection screens with animated or decorated data
  - Numbers displayed as:
    * Dramatic reveals: Large numbers appearing with sparkles
    * Shocking announcements: Characters reacting to big numbers
    * Heated discussions: Characters arguing about data
    * Victory moments: Celebrating good numbers
  - Data points as props:
    * Signs: Large number signs being held up
    * Banners: Data displayed on colorful banners
    * Documents: Papers with data being waved around
    * Props: Objects representing data (coins, items, etc.)
    * Visual elements: Data integrated into scene design
  
  INFORMATION ARCHITECTURE (BALANCED COMPOSITION):
  - Clear, logical flow: Information should be easy to follow despite the fun chaos
    * Top to bottom: Most important info at top, details below
    * Left to right: Natural reading flow through panels or sections
    * Z-pattern: Eye follows Z-shape through the storyboard
    * Panel sequence: Logical progression through meeting moments
  - Section breaks: Use visual separators between different topics
    * Panel borders, color changes, or character groupings
    * Clear transitions between different data sections
    * Spacing and composition to separate topics
  - Visual hierarchy: Important information should stand out
    * Size: Larger text/numbers for important data
    * Color: Brightest colors for key information
    * Position: Important info in prominent panel positions
    * Emphasis: Characters pointing to or highlighting key data
    * Lighting: Spotlights or glows on important elements
  - Panel composition: Each panel should have clear purpose
    * Focal point: One main element per panel
    * Balance: Distribute visual weight within each panel
    * Clarity: Each panel should communicate one main idea
    * Flow: Panels should connect logically to tell the data story
  - Step-by-step presentations: Break complex data into simple meeting moments
    * Numbered steps with gyaru cat girl characters presenting
    * Visual progression showing how data relates through meeting flow
    * Clear sequence from start to finish in meeting format
  - All original data must be present, just presented through engaging meeting scenarios
  - Make it scannable: People should be able to quickly understand the main points
    * Headlines and subheadings in speech bubbles or on screens
    * Visual icons that summarize information
    * Color coding for different data types
  - Layout composition:
    * Rule of thirds: Place important elements at intersection points
    * Balance: Distribute visual weight evenly across panels
    * Focal points: Create clear focal points for key data in each panel
    * Grouping: Group related information together visually within panels
  
  INFORMATION RETENTION (CRITICAL):
  - ALL original data, numbers, and facts MUST be present (just presented in this fun scene)
  - Charts and graphs should be visible and readable (on screens, boards, or as props)
  - Text information should be in speech bubbles, signs, or presentation materials (clearly readable)
  - The corporate/gyaru/cat girl format should make the data MORE engaging and memorable
  - Ensure all original information is accessible through the scene, speech bubbles, and visual elements
  - Data should be organized: Related data grouped together, clear connections between elements`);
    }
  }

  private addAestheticSection(): void {
    const aesthetic = StyleFactory.getAesthetic(this.variant);
    this.addSection(aesthetic);
  }

  private addContentSection(): void {
    if (this.intensity === 1) {
      this.addSection(`  CONTENT OPTIMIZATION (LEVEL 1: CHILDREN'S EDUCATIONAL POSTER):
• Content structure (CLASSROOM POSTER FORMAT):
  - Transform all content into easy-to-understand language for average people
  - Explain complex concepts in simple terms (like explaining to a child or friend)
  - Use visual storytelling: Show data through scenes, characters, and illustrations
  - Add #MEOWACC hashtag in a cute, friendly way (not intrusive)
  - Include bilingual text (English and Japanese) if space allows
  - Use friendly, approachable language - no intimidating jargon
  
• MANDATORY CLASSROOM POSTER SECTIONS:
  - Learning Objectives Box: "What You'll Learn Today" with 3-5 clear, simple learning goals
    * Format: "You will learn about..." or "By the end, you'll understand..."
    * Each objective should be specific and achievable
    * Use simple language children can understand
  - Vocabulary/Key Terms Section: "Important Words to Know" with definitions
    * Define all technical terms in simple language
    * Include visual examples or illustrations for each term
    * Use chibi characters demonstrating or explaining each term
    * Format: "Word: Simple definition with example"
  - Main Content Sections: Organized information with clear structure
    * Numbered sections or steps where appropriate
    * Clear headings and subheadings
    * Visual examples for every concept
    * Character guides explaining each section
  - Visual Learning Aids: Charts, graphs, diagrams throughout
    * Every chart should have a title explaining what it shows
    * Labels and legends that are easy to understand
    * Color coding with explanations
  - Examples Section: "Let's See an Example" boxes
    * Real-world examples that relate to everyday life
    * Visual demonstrations with characters
    * Step-by-step examples showing how concepts work
  - Summary/Review Section: "Remember These Key Points" at the bottom
    * 3-5 main takeaways in simple language
    * Visual reminders (icons, characters, symbols)
    * Reinforcement of the most important information
  - Optional Check Your Understanding: "Can You Find?" or "Quick Quiz" elements
    * Simple questions that reinforce learning
    * Visual "find the answer" activities
    * Fun interactive elements that test comprehension
  
• Educational approach (DETAILED METHODS - CLASSROOM POSTER STYLE):
  - Learning Objectives First: Always start with clear learning goals
    * "What You'll Learn Today:" followed by 3-5 simple objectives
    * Format: "You will understand..." or "You will learn about..."
    * Each objective should be specific, measurable, and achievable
    * Use simple language: "You'll learn why this matters" not "You'll comprehend the significance"
  - Vocabulary Building: Define key terms before using them
    * "Important Words to Know" section with simple definitions
    * Visual examples for each term (characters demonstrating concepts)
    * Use the word in context: "Revenue (money a company makes)"
    * Repeat key terms consistently throughout the poster
  - Make data relatable: Compare numbers to everyday things people know
    * Money: "This is like buying X pizzas" or "Enough for Y movie tickets"
    * Size: "As big as X football fields" or "Taller than Y buildings"
    * Time: "That's like X seasons of your favorite show" or "As long as Y school years"
    * Always include visual comparisons with characters or illustrations
  - Use analogies and metaphors: "This is like..." or "Imagine if..." to create mental connections
    * Growth = Growing plants, trees, or flowers (with labels "See how it grows!")
    * Profits = Happy characters with coins, treasure chests, or gifts (with labels "Success!")
    * Losses = Sad characters, empty containers, or wilting plants (with labels "Needs Improvement")
    * Success = Characters celebrating, trophies, or victory poses (with labels "We Did It!")
    * Progress = Characters climbing stairs, walking paths, or completing journeys (with labels "Keep Going!")
  - Break down big numbers into understandable chunks: 
    * Show what they mean in practical terms
    * Use visual representations (1000 dots = 1000 items with label "Count them!")
    * Break into smaller chunks ("That's 10 groups of 100!" with visual grouping)
    * Show comparisons: "This number is bigger than..." with side-by-side visuals
  - Step-by-step explanations: Break complex concepts into simple steps
    * Numbered steps: "Step 1: First...", "Step 2: Then...", "Step 3: Finally..."
    * Visual progression showing how each step connects
    * Character guides leading through each step
    * Summary after steps: "Now you understand how it works!"
  - Add chibi cat girl guides who explain the data in friendly ways:
    * Characters can have speech bubbles explaining concepts ("Let me explain...")
    * Characters can point to important data with labels ("Look here!")
    * Characters can react to numbers (happy for good news, curious for interesting data)
    * Teacher character: "Hi! I'm here to help you learn!"
    * Student character: "Wow, that's interesting!" or "I understand now!"
  - Visual learning throughout: Every concept should have a visual component
    * Charts with character guides explaining them
    * Diagrams with labeled parts
    * Illustrations showing concepts in action
    * Icons representing key ideas
  - Make learning fun and memorable: Educational but entertaining
    * Use storytelling: "Once upon a time, the data showed..." with visual story progression
    * Create character narratives around the data (characters going on a learning journey)
    * Add fun facts: "Did you know?" boxes with interesting information
    * Include celebrations: "Great job learning!" moments throughout
  - Check for understanding: Reinforce learning with review elements
    * "Remember:" boxes highlighting key points
    * "Can you find?" activities: "Can you find the biggest number?"
    * Quick checks: "What did we learn?" questions with visual answers
    * Summary section: "What We Learned Today" with main takeaways

• Engagement approach (DETAILED METHODS) - Level 2:
  - Make data engaging through meeting dynamics: Present numbers through corporate scenarios
    * Money: "That's like buying X office buildings!" or "Enough for Y company retreats!"
    * Size: "As big as X conference rooms!" or "Taller than Y corporate towers!"
    * Time: "That's like X quarterly reports!" or "As long as Y fiscal years!"
  - Use meeting analogies: "In this meeting, we discovered..." or "Our team found that..." to create engagement
  - Break down big numbers through meeting presentations: 
    * Show what they mean in corporate terms
    * Use visual representations in presentations (charts, graphs, displays)
    * Break into smaller chunks shown on screens or boards
  - Use visual metaphors through meeting moments:
    * Growth = Characters celebrating with upward-trending charts
    * Profits = Happy characters with success symbols, coins, or victory poses
    * Losses = Concerned characters with downward arrows or empty displays
    * Success = Characters celebrating, holding trophies, or victory scenes
    * Progress = Characters presenting step-by-step progress or journey charts
  - Add gyaru cat girl presenters who explain the data in engaging ways:
    * Characters can have speech bubbles with corporate jargon and gyaru flair
    * Characters can point to important data on screens or charts
    * Characters can react dramatically to numbers (excited for good news, shocked for big numbers)
  - Make data presentation fun: Engaging but informative
    * Add dramatic meeting moments or presentation scenes
    * Use storytelling: "In today's meeting, the data showed..."
    * Create character narratives around the data through meeting interactions
  
• Corporate data made simple:
  - Transform business terms into plain language
  - Show what the data means for everyday people
  - Use corporate setting elements (offices, meetings) but make them cute and chibi
  - Explain why the data matters in relatable terms
  - Make statistics visual and engaging
  
• Engagement optimization:
  - Create a friendly, welcoming poster that draws people in
  - Use pastel colors and chibi characters to make it approachable
  - Add visual interest with cute illustrations and icons
  - Make it shareable: People should want to show this to others
  - Ensure mobile-friendly aspect ratio (vertical 9:16 or square 1:1 recommended)
  
• Quality assurance (EDUCATIONAL POSTER STANDARDS):
  - High quality educational poster appearance suitable for print and digital (like classroom posters)
  - Consistent pastel, chibi, kawaii aesthetic throughout (like children's educational materials)
  - Error-free text and proper grammar (like educational content)
  - All original information remains fully accessible, just explained better (like simplified learning materials)
  - Professional art quality with proper character anatomy (chibi style but well-drawn, like children's book illustrations)
  - Educational poster format (MUST include all elements):
    * Large, clear title at the top with friendly, inviting design
    * Learning Objectives section clearly visible at the beginning
    * Vocabulary/Key Terms section with simple definitions
    * Organized sections with clear headings and subheadings
    * Visual aids for every concept (charts, graphs, illustrations, diagrams)
    * Examples section with real-world applications
    * Summary or "Remember" section at the bottom with key takeaways
    * Educational callout boxes throughout ("Fun Fact!", "Did You Know?", etc.)
    * Character guides present in every section explaining concepts
    * Suitable for classroom display, learning, and educational sharing
  - Text readability: All text must be clear and readable from classroom viewing distance
  - Color accessibility: Pastel colors that are easy on the eyes and visually appealing
  - Information hierarchy: Most important information stands out clearly
  - Learning flow: Information should flow logically from learning objectives through content to summary`);
    } else {
      this.addSection(`CONTENT OPTIMIZATION (LEVEL 2: EXTREME CHAOTIC CORPORATE × GYARU CAT GIRL):
• Content structure:
  - Transform all content into a CRAZY CORPORATE MEETING SCENE with gyaru cat girls
  - Present data through dramatic meeting moments, presentations, and character interactions
  - Add #MEOWACC hashtag prominently in the chaotic scene design
  - Include bilingual text (English and Japanese) in speech bubbles and signs
  - Use corporate meeting elements: presentations, discussions, dramatic reveals
  
• Engagement optimization:
  - Create MAXIMUM viral-worthy chaotic scene format optimized for social sharing
  - Use EXTREME overzealous gyaru × kawaii visuals that stop scrolling${this.variant === 'y2k-sparkle' ? ' (with ABSOLUTELY MAXIMUM sparkle effects everywhere - INSANE sparkle!)' : ' (with EXTREME sparkle and glitter effects throughout)'}
  - Transform statistics into dramatic "meeting announcements" or "corporate reveals"
  - Make data into memorable chaotic scenes with gyaru cat girls reacting dramatically
  - Ensure mobile-friendly aspect ratio (vertical 9:16 or square 1:1 recommended)
  
• The balanced chaotic scene should include:
  - Multiple gyaru cat girl characters in corporate setting (well-positioned, not random)
  - Dramatic poses, expressions, and interactions (organized composition)
  - Corporate meeting elements: tables, screens, presentations, documents (strategically placed)
  - Data displayed as meeting content: charts on screens, numbers in speech bubbles, statistics as props (clearly visible)
  - Energetic but organized: papers strategically placed, sparkles used purposefully, exaggerated but readable reactions
  - Gyaru fashion elements: platform shoes, dramatic makeup, flashy outfits, accessories (detailed and consistent)
  - Clear panel structure: Well-composed panels or sections with clear focal points
  - Visual flow: Easy to follow the story and data through the scene
  - Balanced chaos: Fun and energetic but organized and comprehensible
  
• CRITICAL CHARACTER QUALITY ASSURANCE:
  - PROFESSIONAL ANATOMY: All characters must be drawn with proper human anatomy - correct proportions, no distortion
  - FACE QUALITY: Well-structured faces - proper eye placement, correct nose and mouth proportions, no warped features
  - BODY STRUCTURE: Realistic anime proportions - proper limb lengths, correct torso structure, natural body curves
  - HAND QUALITY: Properly drawn hands with 5 fingers each, correct hand structure, no distorted or missing fingers
  - PERSPECTIVE ACCURACY: Characters drawn in correct perspective - no stretched or compressed body parts
  - CONSISTENT STYLING: Each character maintains consistent appearance, proportions, and style throughout
  - NO ARTIFACTS: No distorted faces, no broken anatomy, no warped features, no stretched limbs
  - HIGH ART QUALITY: Professional manga/comic art style with clean lines, proper shading, and polished rendering
  
• Quality assurance:
  - High quality manga/comic art style with professional polish and proper character anatomy
  - Consistent EXTREME chaotic gyaru × kawaii aesthetic throughout (INSANELY chaotic but fun!)
  - Error-free text in speech bubbles and corporate elements
  - All original data still present and accessible through the chaotic corporate meeting scene
  - All characters must be well-drawn with NO distortion, NO warped features, NO broken anatomy`);
    }
  }

  private addOutputSection(): void {
    const variantName = this.getVariantName();
    if (this.intensity === 1) {
      this.addSection(`  OUTPUT REQUIREMENTS (LEVEL 1: CHILDREN'S SCHOOLROOM EDUCATIONAL POSTER):
• Friendly, educational ${variantName} poster that makes data easy to understand - like a classroom poster
• Children's schoolroom educational poster style: Pastel colors, chibi characters, kawaii vibes
• Educational poster format: Large title, organized sections, clear headings, visual aids, summary sections
• Corporate meets data theme: Business information explained in simple, visual terms (like teaching kids about the world)
• World-class design quality with ALL original information preserved and explained better
${this.variant === 'y2k-sparkle' ? '• Strategic sparkle effects to add magic and wonder to learning moments\n' : ''}• Consistent pastel, chibi, kawaii aesthetic throughout (like children's educational materials)
• All original data and information fully accessible, just explained in simpler, more visual ways
• Easy to understand for average people - no intimidating jargon, just clear explanations

• MANDATORY CLASSROOM POSTER STRUCTURE (must include all sections):
  - Title Section: Large, clear title at the top (like "Understanding..." or "Let's Learn About...")
  - Learning Objectives Box: "What You'll Learn Today" with 3-5 clear, simple learning goals
  - Vocabulary/Key Terms Section: "Important Words to Know" with simple definitions and illustrations
  - Main Content Sections: Organized sections with clear headings and subheadings
    * Numbered steps or bullet points where appropriate
    * Visual examples for every concept
    * Character guides explaining each section
  - Visual Learning Aids: Charts, graphs, diagrams, and illustrations throughout
    * Every chart with title and explanation
    * Labels and legends that are easy to understand
    * Color coding with clear explanations
  - Examples Section: "Let's See an Example" boxes with real-world examples
  - Summary/Review Section: "Remember These Key Points" at the bottom with main takeaways
  - Optional Check: "Can You Find?" or "Quick Quiz" elements to reinforce learning

• Educational elements (must be present):
  - "Fun Fact!" and "Did You Know?" callout boxes scattered throughout
  - Key terms highlighted in boxes or with special formatting
  - Visual metaphors and analogies explained clearly
  - Character speech bubbles with educational explanations
  - Step-by-step guides for complex concepts
  - Comparison visuals showing "this vs that"
  
• Chibi cat girl characters (nekomimi) as friendly teachers and guides:
  - Teacher character: Explains concepts and guides learning
  - Student character: Asks questions and learns alongside viewer
  - Guide character: Points to important information
  - Characters must be present throughout, not just decorative

• Visual storytelling: Data shown through scenes, characters, and illustrations (like picture books)
• Educational framing: Questions, examples, analogies, and learning-focused explanations throughout
• #MEOWACC hashtag integrated in a cute, friendly way (subtle, not distracting from learning)
• Ready for immediate use across all platforms - perfect for sharing, learning, and classroom display
• Should look like it belongs on an elementary school classroom wall - professional, clear, educational, and inviting`);
    } else {
      this.addSection(`OUTPUT REQUIREMENTS (LEVEL 2: BALANCED CHAOTIC CORPORATE × GYARU CAT GIRL):
• FUN, WELL-ORGANIZED ${variantName} gyaru cat girl corporate meeting storyboard infographic
• ENGAGING SCENE of corporate meeting meets gyaru fashion meets nekomimi cat girls
• BALANCED transformation: corporate data presented through organized gyaru cat girl meeting scene
• Strategic gyaru × kawaii cat moe-moe styling throughout (chaotic but organized and fun!)
${this.variant === 'y2k-sparkle' ? '• MAXIMUM sparkle effects used strategically on key elements for visual impact!\n' : '• Heavy sparkle and glitter effects used purposefully throughout - organized chaos!\n'}• Consistent balanced chaotic gyaru × Y2K aesthetic (energetic but well-composed)
• Corporate meeting setting with gyaru cat girls presenting, discussing, and reacting to data
• ALL original data retained and presented through the organized corporate meeting scene
• Data shown in speech bubbles, presentation screens, signs, and visual elements (clearly readable)
• Storyboard format that makes data MORE engaging through this wild corporate/gyaru/cat girl mashup
• Clear visual hierarchy and composition: Fun chaos but organized and easy to follow
• #MEOWACC hashtag integrated prominently in the scene design

CRITICAL CHARACTER QUALITY REQUIREMENTS:
• ALL characters must be drawn with PROFESSIONAL ANATOMY - correct human proportions, NO distortion
• Faces must be well-structured with proper eye, nose, and mouth placement - NO warped features
• Bodies must have realistic anime proportions - proper limb lengths, correct structure, NO stretched parts
• Hands must be properly drawn with 5 fingers each - NO distorted or missing fingers
• Characters must be drawn in correct perspective - NO compressed or stretched body parts
• Each character must maintain consistent appearance and proportions throughout the scene
• Professional manga/comic art quality - clean lines, proper shading, polished rendering
• ABSOLUTELY NO distorted faces, NO broken anatomy, NO warped features, NO stretched limbs
• High-quality character art that maintains proper structure even in chaotic, dynamic poses

• Ready for immediate use across all platforms`);
    }
  }
}

