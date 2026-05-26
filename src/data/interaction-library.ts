import type { IconName } from './icons';
import { interactionCategories } from './categories';

export type InteractionLibraryItem = {
  id: string;
  name: string;
  icon: IconName;
  purpose: string;
  bestUsedFor: string;
  previewTitle: string;
  previewBody: string;
  previewHighlights: string[];
  demoHref?: string;
  demoLabel?: string;
};

export type InteractionLibraryCategory = {
  id: string;
  label: string;
  icon: IconName;
  description: string;
  tint: string;
  items: InteractionLibraryItem[];
};

const interactionLibraryItems: Record<string, InteractionLibraryItem[]> = {
  'knowledge-checks': [
    {
      id: 'multiple-choice-quiz',
      name: 'Multiple Choice Quiz',
      icon: 'circleHelp',
      purpose: 'Single-select question blocks for quick concept validation and immediate feedback.',
      bestUsedFor: 'Lesson checkpoints, recap moments, and low-friction formative assessment.',
      previewTitle: 'Single-select checkpoint flow',
      previewBody: 'A focused prompt, four answer choices, and inline coaching that keeps the learner moving.',
      previewHighlights: ['Clear prompt framing', 'Instant feedback state', 'Reusable answer pattern'],
      demoHref: '/playground#knowledge-check',
      demoLabel: 'Open preview'
    },
    {
      id: 'true-false',
      name: 'True / False',
      icon: 'bookOpenCheck',
      purpose: 'Binary knowledge checks for fast validation of rules, facts, and policy distinctions.',
      bestUsedFor: 'Compliance refreshers, factual recalls, and confidence-building spot checks.',
      previewTitle: 'Binary response checkpoint',
      previewBody: 'A tight prompt paired with a confident yes-no response pattern and short explanation.',
      previewHighlights: ['Fast interaction loop', 'Low cognitive load', 'Inline rationale reveal']
    },
    {
      id: 'drag-to-sort',
      name: 'Drag-to-Sort',
      icon: 'combine',
      purpose: 'Sortable cards that ask learners to group, prioritize, or sequence information actively.',
      bestUsedFor: 'Process ordering, category sorting, and concept grouping activities.',
      previewTitle: 'Sortable card grouping',
      previewBody: 'Learners move options into clearly labeled zones to reinforce classification and order.',
      previewHighlights: ['Hands-on classification', 'Clear target states', 'Strong remediation potential']
    },
    {
      id: 'scenario-question',
      name: 'Scenario Question',
      icon: 'gitBranch',
      purpose: 'Context-led question moments that test judgment instead of only fact recall.',
      bestUsedFor: 'Applied assessment, customer decisions, and ethical choice reinforcement.',
      previewTitle: 'Judgment-led question card',
      previewBody: 'A short scenario setup, branching answer choices, and coaching-rich feedback language.',
      previewHighlights: ['Applied decision check', 'Context before answer', 'Feedback-led learning'],
      demoHref: '/playground#scenario-decision-card',
      demoLabel: 'Open preview'
    },
    {
      id: 'confidence-check',
      name: 'Confidence Check',
      icon: 'brainCircuit',
      purpose: 'Self-rating prompts that help learners reflect on certainty before or after a response.',
      bestUsedFor: 'Metacognition, reflection pulses, and pre-assessment readiness checks.',
      previewTitle: 'Confidence pulse panel',
      previewBody: 'A lightweight self-rating moment that reveals how sure the learner feels before moving on.',
      previewHighlights: ['Confidence calibration', 'Reflective pause', 'Easy to layer into any lesson']
    }
  ],
  'product-discovery': [
    {
      id: 'product-hotspot',
      name: 'Product Hotspot',
      icon: 'mousePointerClick',
      purpose: 'Clickable hotspot overlays for exploring products, environments, or annotated screens.',
      bestUsedFor: 'Product tours, store walkthroughs, and guided image-based discovery.',
      previewTitle: 'Hotspot exploration stage',
      previewBody: 'An immersive visual canvas with layered callouts that reveal detail only when needed.',
      previewHighlights: ['Visual storytelling', 'Layered detail panels', 'Guided exploration'],
      demoHref: '/playground#hotspot-interaction',
      demoLabel: 'Open preview'
    },
    {
      id: 'feature-reveal',
      name: 'Feature Reveal',
      icon: 'layers3',
      purpose: 'Progressive reveal cards or layers that connect a feature to value and meaning.',
      bestUsedFor: 'Feature explanation, benefit messaging, and launch storytelling.',
      previewTitle: 'Feature-to-benefit reveal',
      previewBody: 'A compact reveal sequence that turns a static list of features into an intentional guided story.',
      previewHighlights: ['Layered explanation', 'Benefit framing', 'Easy mobile adaptation'],
      demoHref: '/playground#flip-reveal-cards',
      demoLabel: 'Open preview'
    },
    {
      id: 'product-comparison',
      name: 'Product Comparison',
      icon: 'split',
      purpose: 'Side-by-side comparison surfaces that clarify differences between options or tiers.',
      bestUsedFor: 'Range comparison, upsell education, and buyer guidance.',
      previewTitle: 'Comparison decision table',
      previewBody: 'Two to three options share one structured frame so learners can compare fit, features, and tradeoffs.',
      previewHighlights: ['Stable comparison context', 'Clear differentiation', 'Ideal for recommendation flows']
    },
    {
      id: 'recommendation-builder',
      name: 'Recommendation Builder',
      icon: 'binoculars',
      purpose: 'Guided recommendation patterns that translate needs into suggested products or routes.',
      bestUsedFor: 'Consultative selling, needs analysis, and product guidance practice.',
      previewTitle: 'Needs-to-fit recommender',
      previewBody: 'A short decision flow that translates learner input into a tailored recommendation state.',
      previewHighlights: ['Consultative feel', 'Needs-driven logic', 'Clear decision outcome']
    },
    {
      id: 'product-selector',
      name: 'Product Selector',
      icon: 'layoutDashboard',
      purpose: 'Interactive selection modules that help users narrow options based on goals or context.',
      bestUsedFor: 'Product filtering, onboarding setup, and role-based product guidance.',
      previewTitle: 'Guided selection module',
      previewBody: 'A lightweight selector experience that helps learners arrive at the right product path with confidence.',
      previewHighlights: ['Option narrowing', 'Clear selection states', 'Strong for guided setup']
    }
  ],
  'navigation-systems': [
    {
      id: 'module-menu',
      name: 'Module Menu',
      icon: 'panelLeft',
      purpose: 'Section menus that keep lesson structure visible and easy to return to.',
      bestUsedFor: 'Longer modules, multi-part lessons, and curriculum overviews.',
      previewTitle: 'Persistent module rail',
      previewBody: 'A menu pattern that keeps hierarchy, progress, and lesson entry points visible without overwhelming the screen.',
      previewHighlights: ['Clear hierarchy', 'Fast re-entry', 'Desktop and mobile friendly']
    },
    {
      id: 'stepper-navigation',
      name: 'Stepper Navigation',
      icon: 'waypoints',
      purpose: 'Linear step progressions that orient learners through a set path or workflow.',
      bestUsedFor: 'Processes, onboarding sequences, and multi-step interactions.',
      previewTitle: 'Step-by-step journey shell',
      previewBody: 'A calm stepper shows where the learner is, what comes next, and how much remains.',
      previewHighlights: ['Progress orientation', 'Reduced ambiguity', 'Strong for guided tasks']
    },
    {
      id: 'progress-tracker',
      name: 'Progress Tracker',
      icon: 'workflow',
      purpose: 'Persistent progress indicators that reinforce momentum through a course or activity.',
      bestUsedFor: 'Journeys, simulations, and repeated task experiences.',
      previewTitle: 'Progress-aware framework',
      previewBody: 'A lightweight progress treatment that reinforces completion without becoming a dashboard.',
      previewHighlights: ['Momentum cues', 'Low visual noise', 'Easy to layer across patterns']
    },
    {
      id: 'breadcrumb-journey',
      name: 'Breadcrumb Journey',
      icon: 'rows3',
      purpose: 'Compact breadcrumb trails that help users understand context within nested lesson structures.',
      bestUsedFor: 'Multi-level academies, reference hubs, and resource trees.',
      previewTitle: 'Context breadcrumb line',
      previewBody: 'A clean breadcrumb pattern clarifies the learner’s location inside a deeper structure.',
      previewHighlights: ['Context visibility', 'Low-friction navigation', 'Useful for nested experiences']
    },
    {
      id: 'interactive-map',
      name: 'Interactive Map',
      icon: 'monitorPlay',
      purpose: 'Visual map-based navigation that turns lesson wayfinding into a more exploratory experience.',
      bestUsedFor: 'Learning paths, store layouts, process maps, and visual academies.',
      previewTitle: 'Map-led wayfinding stage',
      previewBody: 'A map or node-based structure lets learners understand the full learning landscape at a glance.',
      previewHighlights: ['Exploratory orientation', 'Visual structure', 'Strong for academies']
    }
  ],
  'branching-scenarios': [
    {
      id: 'decision-tree',
      name: 'Decision Tree',
      icon: 'gitBranch',
      purpose: 'Structured branching flows that make choices and consequences visible over time.',
      bestUsedFor: 'Leadership decisions, service scenarios, and compliance practice.',
      previewTitle: 'Visible branch logic',
      previewBody: 'A decision tree shows how one response can route learners into different outcomes and coaching states.',
      previewHighlights: ['Clear path structure', 'Consequence visibility', 'Strong for guided practice']
    },
    {
      id: 'customer-conversation',
      name: 'Customer Conversation',
      icon: 'users',
      purpose: 'Dialogue-led practice moments for learner responses inside realistic customer conversations.',
      bestUsedFor: 'Sales enablement, objection handling, and service practice.',
      previewTitle: 'Dialogue-driven conversation',
      previewBody: 'A conversational shell helps learners test phrasing, timing, and response quality in a human context.',
      previewHighlights: ['Realistic dialogue flow', 'Emotional response cues', 'Great for sales practice'],
      demoHref: '/simulation',
      demoLabel: 'Open demo'
    },
    {
      id: 'consequence-path',
      name: 'Consequence Path',
      icon: 'split',
      purpose: 'Outcome-led scenario patterns that reveal the cost or impact of a choice over time.',
      bestUsedFor: 'Policy decisions, risk training, and judgment practice.',
      previewTitle: 'Outcome-first branching',
      previewBody: 'A consequence path shows how learner choices create immediate and delayed results inside a scenario.',
      previewHighlights: ['Visible stakes', 'Strong remediation potential', 'Useful for reflective debriefs']
    },
    {
      id: 'roleplay-scenario',
      name: 'Roleplay Scenario',
      icon: 'briefcaseBusiness',
      purpose: 'Role-specific scenario patterns for rehearsing responses in realistic workplace moments.',
      bestUsedFor: 'Manager training, frontline coaching, and workplace conversations.',
      previewTitle: 'Role-based response practice',
      previewBody: 'A roleplay frame gives context, a persona, and a response pathway that feels grounded in real work.',
      previewHighlights: ['Persona-driven practice', 'Context-rich decisions', 'Good for multi-role training']
    },
    {
      id: 'choose-your-response',
      name: 'Choose Your Response',
      icon: 'shuffle',
      purpose: 'Compact response-choice cards that quickly test what the learner would say or do next.',
      bestUsedFor: 'Micro-scenarios, discussion prompts, and conversation practice.',
      previewTitle: 'Quick response rehearsal',
      previewBody: 'A concise scenario prompt paired with three response options creates an easy-to-scan branching moment.',
      previewHighlights: ['Fast scenario format', 'High replay value', 'Works inside short lessons'],
      demoHref: '/playground#scenario-decision-card',
      demoLabel: 'Open preview'
    }
  ],
  'motion-interactions': [
    {
      id: 'scroll-reveal',
      name: 'Scroll Reveal',
      icon: 'wandSparkles',
      purpose: 'Progressive content reveals tied to scroll movement to guide attention and pacing.',
      bestUsedFor: 'Narrative sections, premium launches, and visual explainers.',
      previewTitle: 'Scroll-paced reveal sequence',
      previewBody: 'Content appears as the learner moves through the story, helping sections feel staged instead of dumped all at once.',
      previewHighlights: ['Guided attention', 'Strong editorial feel', 'Works well for premium showcases']
    },
    {
      id: 'parallax-cards',
      name: 'Parallax Cards',
      icon: 'layers3',
      purpose: 'Layered cards with subtle depth movement that create a premium sense of space.',
      bestUsedFor: 'Hero moments, interaction galleries, and showcase storytelling.',
      previewTitle: 'Depth-based card movement',
      previewBody: 'Cards move at slightly different speeds to create calm depth and a more cinematic visual rhythm.',
      previewHighlights: ['Depth without clutter', 'Premium visual polish', 'Strong for banners and showcases']
    },
    {
      id: 'floating-ui-cards',
      name: 'Floating UI Cards',
      icon: 'layoutDashboard',
      purpose: 'Hovering interface cards that make a static composition feel alive and layered.',
      bestUsedFor: 'Product storytelling, interaction labs, and landing-stage previews.',
      previewTitle: 'Floating interface composition',
      previewBody: 'A small cluster of UI surfaces drifts gently to create motion without overwhelming the page.',
      previewHighlights: ['Ambient motion', 'Clean visual depth', 'Helpful for hero sections']
    },
    {
      id: 'animated-timeline',
      name: 'Animated Timeline',
      icon: 'timeline',
      purpose: 'Timelines that reveal milestones with motion and progressive visual guidance.',
      bestUsedFor: 'Process storytelling, onboarding journeys, and transformation narratives.',
      previewTitle: 'Animated milestone reveal',
      previewBody: 'A timeline animates step transitions and connectors to make sequence feel more legible and alive.',
      previewHighlights: ['Sequenced focus', 'Progressive storytelling', 'Great for process education'],
      demoHref: '/playground#timeline-interaction',
      demoLabel: 'Open preview'
    },
    {
      id: 'microinteraction-buttons',
      name: 'Microinteraction Buttons',
      icon: 'mousePointerClick',
      purpose: 'Purposeful button hover and press states that improve clarity and perceived quality.',
      bestUsedFor: 'System-level polish, repeated call-to-action patterns, and interaction feedback.',
      previewTitle: 'Refined action-state system',
      previewBody: 'Small motion and state changes make interactions feel more responsive, confident, and premium.',
      previewHighlights: ['Responsive feel', 'Reusable system pattern', 'Low-risk polish layer']
    }
  ],
  timelines: [
    {
      id: 'process-timeline',
      name: 'Process Timeline',
      icon: 'timeline',
      purpose: 'Step-by-step process flows that make sequence and dependencies easy to understand.',
      bestUsedFor: 'Operational training, policy walkthroughs, and procedural guidance.',
      previewTitle: 'Operational sequence timeline',
      previewBody: 'A process timeline turns dense steps into a clear visual sequence with room for explanation at each stage.',
      previewHighlights: ['Process clarity', 'Easy sequencing', 'Good for operational teaching']
    },
    {
      id: 'onboarding-journey',
      name: 'Onboarding Journey',
      icon: 'waypoints',
      purpose: 'Milestone-based onboarding views that map the first days or weeks into digestible stages.',
      bestUsedFor: 'New hire ramp-up, first-30-day plans, and role readiness paths.',
      previewTitle: 'First-week milestone map',
      previewBody: 'An onboarding journey shows what happens when, what matters now, and what success looks like at each phase.',
      previewHighlights: ['Clarity for new hires', 'Milestone framing', 'Easy to revisit']
    },
    {
      id: 'policy-flow',
      name: 'Policy Flow',
      icon: 'shieldCheck',
      purpose: 'Policy and compliance flows that make procedural decisions visible in sequence.',
      bestUsedFor: 'Escalation pathways, issue handling, and rules-driven processes.',
      previewTitle: 'Policy sequence explainer',
      previewBody: 'A policy flow breaks required action into sequential checkpoints so learners understand both order and rationale.',
      previewHighlights: ['Compliance clarity', 'Strong for escalation', 'Reduces ambiguity']
    },
    {
      id: 'sales-journey',
      name: 'Sales Journey',
      icon: 'briefcaseBusiness',
      purpose: 'Customer and seller journey views that show how a conversation or sale progresses over time.',
      bestUsedFor: 'Sales enablement, service journeys, and consultative process education.',
      previewTitle: 'Customer-to-close pathway',
      previewBody: 'A sales journey surfaces the stages, decisions, and proof points that move a conversation toward commitment.',
      previewHighlights: ['Commercial storytelling', 'Clear stage transitions', 'Great for enablement']
    },
    {
      id: 'milestone-tracker',
      name: 'Milestone Tracker',
      icon: 'badgeCheck',
      purpose: 'Milestone-driven tracking patterns that show completion across a learning or performance journey.',
      bestUsedFor: 'Programs, certifications, and structured development paths.',
      previewTitle: 'Milestone completion layer',
      previewBody: 'A milestone tracker keeps major progress visible without relying on heavy dashboard treatments.',
      previewHighlights: ['Visible momentum', 'Program framing', 'Strong for longer journeys']
    }
  ],
  'video-audio': [
    {
      id: 'video-lesson-block',
      name: 'Video Lesson Block',
      icon: 'squarePlay',
      purpose: 'Primary video surfaces with clear playback framing and supporting guidance.',
      bestUsedFor: 'Explainers, demos, expert lessons, and observational practice.',
      previewTitle: 'Video-first learning stage',
      previewBody: 'A clean video block balances playback, support text, and optional prompts without clutter.',
      previewHighlights: ['Media-first structure', 'Supports guidance copy', 'Strong for modular lessons']
    },
    {
      id: 'audio-narration',
      name: 'Audio Narration',
      icon: 'videotape',
      purpose: 'Audio-led learning blocks with narration controls and supporting text.',
      bestUsedFor: 'Story-driven modules, podcast-style lessons, and screen-light experiences.',
      previewTitle: 'Narration-led lesson block',
      previewBody: 'An audio surface foregrounds listening while keeping context, guidance, and transcript access nearby.',
      previewHighlights: ['Supports audio-first learning', 'Clean control area', 'Easy transcript pairing']
    },
    {
      id: 'transcript-panel',
      name: 'Transcript Panel',
      icon: 'panelLeft',
      purpose: 'Docked transcript areas that support accessibility, reference, and review.',
      bestUsedFor: 'Video/audio lessons, compliance records, and searchable review experiences.',
      previewTitle: 'Docked transcript reference',
      previewBody: 'A transcript panel stays close to the media so learners can scan, review, and return without losing context.',
      previewHighlights: ['Accessibility support', 'Fast scanning', 'Useful reference layer']
    },
    {
      id: 'branching-video-moment',
      name: 'Branching Video Moment',
      icon: 'split',
      purpose: 'Decision points embedded around or inside a video sequence.',
      bestUsedFor: 'Scenario videos, service practice, and judgement-based media learning.',
      previewTitle: 'Video decision interruption',
      previewBody: 'A branching video moment pauses the media at the right point and invites the learner to choose a response.',
      previewHighlights: ['Context-rich branching', 'Immersive decision timing', 'Strong for scenario video']
    },
    {
      id: 'pause-and-reflect',
      name: 'Pause and Reflect',
      icon: 'notebookPen',
      purpose: 'Timed media pauses that prompt the learner to think, note, or self-check before continuing.',
      bestUsedFor: 'Leadership content, coaching videos, and reflective learning moments.',
      previewTitle: 'Reflection interrupt state',
      previewBody: 'A short pause prompt helps learners process what they just saw or heard before the lesson moves on.',
      previewHighlights: ['Supports deeper processing', 'Natural pacing break', 'Easy to add to media lessons']
    }
  ],
  gamification: [
    {
      id: 'badge-unlock',
      name: 'Badge Unlock',
      icon: 'badgeCheck',
      purpose: 'Professional badge moments that reward completion or demonstrated progress.',
      bestUsedFor: 'Learning campaigns, certifications, and sales enablement paths.',
      previewTitle: 'Recognition unlock moment',
      previewBody: 'A badge reveal adds a sense of accomplishment without overwhelming the learning experience.',
      previewHighlights: ['Visible recognition', 'Professional feel', 'Simple celebratory pattern']
    },
    {
      id: 'xp-progress',
      name: 'XP Progress',
      icon: 'graduationCap',
      purpose: 'Progress systems that make advancement and effort more visible over time.',
      bestUsedFor: 'Sales journeys, learning streaks, and repeated challenge systems.',
      previewTitle: 'Progress accumulation layer',
      previewBody: 'An XP-style indicator makes repeated participation feel cumulative and rewarding.',
      previewHighlights: ['Motivational progress', 'Useful for campaigns', 'Easy to theme down or up']
    },
    {
      id: 'level-completion',
      name: 'Level Completion',
      icon: 'shieldCheck',
      purpose: 'Structured completion states that frame learning in level-based milestones.',
      bestUsedFor: 'Programs, phased onboarding, and challenge ladders.',
      previewTitle: 'Level-end completion state',
      previewBody: 'A level completion surface marks a meaningful point in the learner journey with clarity and polish.',
      previewHighlights: ['Program structure', 'Clear phase completion', 'Good for milestone framing']
    },
    {
      id: 'streak-tracker',
      name: 'Streak Tracker',
      icon: 'rows3',
      purpose: 'Streak displays that support repeated return behavior and visible momentum.',
      bestUsedFor: 'Daily learning habits, reinforcement programs, and microlearning journeys.',
      previewTitle: 'Return-momentum cue',
      previewBody: 'A streak tracker adds continuity to short learning habits and helps participation feel cumulative.',
      previewHighlights: ['Habit reinforcement', 'Visible consistency', 'Useful for microlearning']
    },
    {
      id: 'unlockable-content',
      name: 'Unlockable Content',
      icon: 'layers3',
      purpose: 'Progressive access patterns that reveal new content or resources when conditions are met.',
      bestUsedFor: 'Programs, tiered academies, and reward-based journeys.',
      previewTitle: 'Progressive content release',
      previewBody: 'An unlock pattern makes the next layer of learning feel earned and intentionally staged.',
      previewHighlights: ['Controlled release', 'Adds progression feel', 'Good for pathways']
    }
  ],
  simulations: [
    {
      id: 'sales-simulation',
      name: 'Sales Simulation',
      icon: 'users',
      purpose: 'A branching sales conversation that lets learners practice customer responses in context.',
      bestUsedFor: 'Sales enablement, consultative conversation practice, and objection handling.',
      previewTitle: 'Conversation-led sales practice',
      previewBody: 'A focused dialogue simulation pairs realistic choices, emotional responses, and clear conversation outcomes.',
      previewHighlights: ['Human conversation flow', 'Role-based practice', 'Outcome-led learning'],
      demoHref: '/simulation',
      demoLabel: 'Open demo'
    },
    {
      id: 'pos-system-walkthrough',
      name: 'POS System Walkthrough',
      icon: 'monitorPlay',
      purpose: 'Guided system practice for point-of-sale processes and transactional confidence.',
      bestUsedFor: 'Retail onboarding, transaction training, and system familiarization.',
      previewTitle: 'System-guided transaction flow',
      previewBody: 'A walkthrough shell layers step prompts, faux UI, and recovery cues for safe system practice.',
      previewHighlights: ['Applied systems practice', 'Step guidance', 'Strong for onboarding']
    },
    {
      id: 'customer-service-practice',
      name: 'Customer Service Practice',
      icon: 'briefcaseBusiness',
      purpose: 'Simulation flows for service conversations, escalation, and recovery practice.',
      bestUsedFor: 'Service training, frontline judgment, and soft-skill rehearsal.',
      previewTitle: 'Service recovery simulation',
      previewBody: 'Learners navigate a live-feeling customer moment and see how service choices shape the outcome.',
      previewHighlights: ['Realistic service context', 'Good for empathy practice', 'Outcome-driven design']
    },
    {
      id: 'software-clickthrough',
      name: 'Software Clickthrough',
      icon: 'mousePointerClick',
      purpose: 'Guided click-by-click product simulations that build procedural confidence safely.',
      bestUsedFor: 'Software onboarding, product adoption, and tool training.',
      previewTitle: 'Interactive software rehearsal',
      previewBody: 'A clickthrough flow lets learners practice the right sequence before touching the live system.',
      previewHighlights: ['Safe procedural practice', 'Click-path guidance', 'Strong for SaaS training']
    },
    {
      id: 'store-scenario',
      name: 'Store Scenario',
      icon: 'workflow',
      purpose: 'Environmental simulations that place learners inside a store-floor or operational scenario.',
      bestUsedFor: 'Retail operations, visual standards, and situational problem-solving.',
      previewTitle: 'Environment-based practice',
      previewBody: 'A store scenario combines context, task prompts, and decision moments inside one believable environment.',
      previewHighlights: ['Context-rich practice', 'Operational judgment', 'Great for retail learning']
    }
  ],
  'reflection-activities': [
    {
      id: 'journal-prompt',
      name: 'Journal Prompt',
      icon: 'notebookPen',
      purpose: 'Structured reflection prompts that help learners connect content to experience and action.',
      bestUsedFor: 'Leadership programs, wellbeing content, and reflective closeouts.',
      previewTitle: 'Guided reflection prompt',
      previewBody: 'A thoughtful writing prompt gives the learner a quiet space to interpret and personalize the lesson.',
      previewHighlights: ['Supports synthesis', 'Calm interaction pattern', 'Easy to revisit']
    },
    {
      id: 'self-assessment',
      name: 'Self-Assessment',
      icon: 'brainCircuit',
      purpose: 'Self-rating moments that help learners evaluate readiness, confidence, or current capability.',
      bestUsedFor: 'Coaching journeys, role readiness checks, and reflective introductions.',
      previewTitle: 'Readiness self-check',
      previewBody: 'A self-assessment pattern helps learners pause, rate themselves, and identify where support is needed.',
      previewHighlights: ['Metacognitive support', 'Fast reflection', 'Useful before or after lessons']
    },
    {
      id: 'commitment-card',
      name: 'Commitment Card',
      icon: 'badgeCheck',
      purpose: 'Action-focused cards that prompt the learner to name a concrete next step.',
      bestUsedFor: 'Workshop closeouts, behaviour-change moments, and leadership programs.',
      previewTitle: 'Action commitment capture',
      previewBody: 'A commitment card turns learning into a practical next action that feels visible and owned.',
      previewHighlights: ['Action orientation', 'Great for closeouts', 'Simple but meaningful']
    },
    {
      id: 'reflection-notes',
      name: 'Reflection Notes',
      icon: 'panelLeft',
      purpose: 'Persistent note areas that let learners capture thoughts as they move through content.',
      bestUsedFor: 'Long-form modules, coaching content, and media learning.',
      previewTitle: 'Inline note-taking lane',
      previewBody: 'A notes panel keeps learner reflections close to the lesson without interrupting the main flow.',
      previewHighlights: ['Supports active processing', 'Always-available note space', 'Works across many lesson types']
    },
    {
      id: 'action-plan',
      name: 'Action Plan',
      icon: 'workflow',
      purpose: 'Multi-step planning interactions that help learners convert insight into a practical follow-through plan.',
      bestUsedFor: 'Leadership development, onboarding, and post-training application planning.',
      previewTitle: 'Post-learning plan builder',
      previewBody: 'An action plan structure helps the learner define next steps, timing, and accountability after the lesson.',
      previewHighlights: ['Application-focused', 'Useful after complex learning', 'Strong for behaviour change']
    }
  ]
};

export const interactionLibraryCategories: InteractionLibraryCategory[] = interactionCategories.map((category) => ({
  id: category.id,
  label: category.label,
  icon: category.icon,
  description: category.description,
  tint: category.tint,
  items: interactionLibraryItems[category.id] ?? []
}));
