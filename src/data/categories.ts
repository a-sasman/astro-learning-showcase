import type { IconName } from './icons';

export type CategoryStat = {
  label: string;
  value: string;
};

export type PreviewCard = {
  title: string;
  detail: string;
  state: string;
};

export type InteractionCategory = {
  id: string;
  label: string;
  icon: IconName;
  eyebrow: string;
  description: string;
  blurb: string;
  tint: string;
  maturity: string;
  sampleCount: number;
  preview: {
    stageLabel: string;
    headline: string;
    body: string;
    stats: CategoryStat[];
    cards: PreviewCard[];
    checkpoints: string[];
  };
  info: {
    bestFor: string[];
    patterns: string[];
    buildNotes: string[];
  };
};

export const interactionCategories: InteractionCategory[] = [
  {
    id: 'knowledge-checks',
    label: 'Knowledge Checks',
    icon: 'bookOpenCheck',
    eyebrow: 'Assessment moments',
    description: 'Confidence-building checkpoints with feedback, reinforcement, and quick remediation.',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer facilisis nisi ut eros commodo, sed dictum lacus tristique.',
    tint: 'var(--tone-plum)',
    maturity: 'Starter set',
    sampleCount: 6,
    preview: {
      stageLabel: 'Checkpoint quiz',
      headline: 'Low-friction validation moments that feel integrated into the lesson flow.',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum gravida sem a urna cursus, non suscipit turpis tempor.',
      stats: [
        { label: 'Attempts', value: '02' },
        { label: 'Confidence', value: '86%' },
        { label: 'Feedback', value: 'Inline' }
      ],
      cards: [
        { title: 'Prompt card', detail: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.', state: 'Question 01' },
        { title: 'Hint reveal', detail: 'Suspendisse potenti. Donec non metus sed justo vehicula pellentesque.', state: 'Assistive layer' },
        { title: 'Review state', detail: 'Mauris malesuada lorem vel sapien tincidunt, et tempor neque dignissim.', state: 'Remediation' }
      ],
      checkpoints: [
        'Prompt with optional coaching and progressive hints',
        'Inline answer states for correct, close, and retry pathways',
        'Reusable slot for remediation snippets and recap messages'
      ]
    },
    info: {
      bestFor: [
        'End-of-module checkpoints and knowledge confidence pulses',
        'Microlearning lessons that need quick validation without heavy assessment UI',
        'Compliance refreshers with supportive correction states'
      ],
      patterns: [
        'Single-select, multi-select, confidence scales, and short-answer review',
        'Feedback-first states that keep learners moving with minimal disruption',
        'Remediation panels that can expand into related resources later'
      ],
      buildNotes: [
        'Structure preview components so feedback slots are swappable per course',
        'Keep scoring logic optional for experience-led demonstrations',
        'Expose copy, status, and progress states from data for rapid prototyping'
      ]
    }
  },
  {
    id: 'product-discovery',
    label: 'Product Discovery',
    icon: 'binoculars',
    eyebrow: 'Guided exploration',
    description: 'Hotspots, guided tours, and layered product storytelling for feature understanding.',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce lobortis massa nec justo placerat, ac pulvinar turpis viverra.',
    tint: 'var(--tone-sky)',
    maturity: 'Showcase ready',
    sampleCount: 5,
    preview: {
      stageLabel: 'Feature discovery tour',
      headline: 'Layered reveal patterns that turn product walkthroughs into learning moments.',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras commodo feugiat velit, a condimentum massa mattis nec.',
      stats: [
        { label: 'Hotspots', value: '07' },
        { label: 'Depth', value: 'Layered' },
        { label: 'Guidance', value: 'Auto' }
      ],
      cards: [
        { title: 'Primary hotspot', detail: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.', state: 'Step 01' },
        { title: 'Floating narrative', detail: 'Curabitur a eros nec nisi convallis eleifend id ut metus.', state: 'Spotlight' },
        { title: 'Feature recap', detail: 'Aliquam erat volutpat. Donec nec lectus et lectus luctus aliquet.', state: 'Summary card' }
      ],
      checkpoints: [
        'Hotspot sequencing that supports self-paced or guided progression',
        'Context panel patterns for feature callouts and layered detail',
        'Space for annotated screenshots, motion cues, and follow-up prompts'
      ]
    },
    info: {
      bestFor: [
        'Software onboarding, platform overviews, and feature launches',
        'Retail or product line showcases that need clickable exploration',
        'Stakeholder demos where product complexity needs to feel approachable'
      ],
      patterns: [
        'Hotspots, reveal overlays, guided spotlights, and layered explainers',
        'Flexible narrative cards that can house copy, media, or quick metrics',
        'Progress indicators that keep users oriented through the story'
      ],
      buildNotes: [
        'Model tour steps as data so the same shell can render different products',
        'Allow preview media and annotation density to scale per client need',
        'Keep the info layer decoupled from artwork for future CMS or JSON feeds'
      ]
    }
  },
  {
    id: 'navigation-systems',
    label: 'Navigation Systems',
    icon: 'waypoints',
    eyebrow: 'Wayfinding patterns',
    description: 'Menus, side rails, progress maps, and orientation systems for longer experiences.',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam feugiat ligula nec cursus fermentum.',
    tint: 'var(--tone-emerald)',
    maturity: 'System baseline',
    sampleCount: 4,
    preview: {
      stageLabel: 'Adaptive course map',
      headline: 'Navigation patterns that help learners understand where they are and what comes next.',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In non justo dapibus, finibus mauris nec, porttitor est.',
      stats: [
        { label: 'Nodes', value: '12' },
        { label: 'Mode', value: 'Adaptive' },
        { label: 'Resume', value: 'Enabled' }
      ],
      cards: [
        { title: 'Primary rail', detail: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.', state: 'Visible at all times' },
        { title: 'Checkpoint trail', detail: 'Sed vulputate nunc ac orci suscipit, a accumsan nisi sagittis.', state: 'Progress map' },
        { title: 'Context drawer', detail: 'Morbi vel erat suscipit, vulputate risus eget, facilisis justo.', state: 'On demand' }
      ],
      checkpoints: [
        'Persistent orientation with section, lesson, and completion cues',
        'Space for course maps, breadcrumbs, and contextual next-step prompts',
        'Patterns for desktop sidebars and mobile bottom-sheet navigation'
      ]
    },
    info: {
      bestFor: [
        'Long-form curricula, academies, and role-based learning pathways',
        'Scenarios that need progress recovery and flexible entry points',
        'Experience refreshes where existing content needs better wayfinding'
      ],
      patterns: [
        'Sticky rails, modular cards, accordion maps, and step indicators',
        'Orientation copy designed for low-cognitive-load scanning',
        'Clear completion and resume states across device sizes'
      ],
      buildNotes: [
        'Keep hierarchy and route metadata in a separate data object',
        'Design the shell so it can support both linear and exploratory flows',
        'Maintain accessible focus order when sidebars collapse on smaller screens'
      ]
    }
  },
  {
    id: 'branching-scenarios',
    label: 'Branching Scenarios',
    icon: 'gitBranch',
    eyebrow: 'Decision journeys',
    description: 'Scenario-based experiences with choices, consequences, and contextual feedback paths.',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque consequat lectus ut erat tincidunt luctus.',
    tint: 'var(--tone-rose)',
    maturity: 'Prototype layer',
    sampleCount: 5,
    preview: {
      stageLabel: 'Decision map',
      headline: 'Choice-driven learning that makes consequence feel visible and meaningful.',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc volutpat pretium dui, a posuere neque viverra ac.',
      stats: [
        { label: 'Paths', value: '09' },
        { label: 'Risk', value: 'Medium' },
        { label: 'Feedback', value: 'Contextual' }
      ],
      cards: [
        { title: 'Choice prompt', detail: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.', state: 'Decision point' },
        { title: 'Outcome branch', detail: 'Vivamus volutpat tortor sed erat ultrices, sit amet egestas justo luctus.', state: 'Immediate result' },
        { title: 'Coach response', detail: 'Duis nec nisi non massa auctor hendrerit in sit amet neque.', state: 'Reflection cue' }
      ],
      checkpoints: [
        'Decision states for best practice, near miss, and escalating risk',
        'Immediate and delayed consequence patterns for richer scenario design',
        'Slots for mentor commentary, learner notes, and retry options'
      ]
    },
    info: {
      bestFor: [
        'Leadership, service, safety, and communication training',
        'Stakeholder demos where narrative consequence needs to be visible fast',
        'Experiences that balance emotional realism with scalable production'
      ],
      patterns: [
        'Decision cards, branch maps, outcome summaries, and reflection loops',
        'Narrative scaffolding that can scale from simple to multi-step stories',
        'Visual consequence states that help learners connect choice to result'
      ],
      buildNotes: [
        'Separate content tree data from layout so stories can grow without rewrites',
        'Keep branching UI resilient to path length changes and optional retries',
        'Build reusable outcome slots for messaging, evidence, and score signals'
      ]
    }
  },
  {
    id: 'motion-interactions',
    label: 'Motion Interactions',
    icon: 'wandSparkles',
    eyebrow: 'Movement systems',
    description: 'Transitions, scroll cues, reveal states, and directional motion for premium polish.',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer tempus ligula sit amet hendrerit posuere.',
    tint: 'var(--tone-violet)',
    maturity: 'Animation kit',
    sampleCount: 7,
    preview: {
      stageLabel: 'Premium motion layer',
      headline: 'Purposeful movement that guides attention without turning the lesson into a gimmick.',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer volutpat sapien vitae augue volutpat, id porttitor est finibus.',
      stats: [
        { label: 'GSAP', value: 'Ready' },
        { label: 'Scroll', value: 'Lenis' },
        { label: 'Reduced motion', value: 'Respectful' }
      ],
      cards: [
        { title: 'Entrance sequence', detail: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.', state: 'Staggered reveal' },
        { title: 'Focus transition', detail: 'Aenean sit amet nisi pulvinar, cursus turpis ac, volutpat est.', state: 'Guided attention' },
        { title: 'State shift', detail: 'Integer interdum leo vel magna malesuada, non hendrerit augue feugiat.', state: 'Responsive cue' }
      ],
      checkpoints: [
        'Reusable reveal classes for hero, cards, and panel transitions',
        'Smooth scrolling baseline that can be toggled for accessibility needs',
        'Motion language designed to feel premium, calm, and corporate'
      ]
    },
    info: {
      bestFor: [
        'High-value demos where polish influences stakeholder confidence',
        'Course launches that need a premium first impression',
        'Interaction libraries that benefit from a consistent motion language'
      ],
      patterns: [
        'Section reveals, staggered cards, guided focus shifts, and scroll easing',
        'Animation tokens that keep timing and intensity consistent',
        'Graceful fallbacks for motion-sensitive users and slower devices'
      ],
      buildNotes: [
        'Keep animation hooks semantic so they can be reused across templates',
        'Prefer progressive enhancement over motion-dependent functionality',
        'Expose duration and easing through CSS variables for brand tuning later'
      ]
    }
  },
  {
    id: 'timelines',
    label: 'Timelines',
    icon: 'timeline',
    eyebrow: 'Sequenced storytelling',
    description: 'Chronologies, process journeys, and milestone views for narrative progression.',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla in diam auctor, interdum mauris eu, cursus justo.',
    tint: 'var(--tone-cyan)',
    maturity: 'Presentation set',
    sampleCount: 4,
    preview: {
      stageLabel: 'Process timeline',
      headline: 'Narrative time-based structures for onboarding, product flow, and historical context.',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus tristique sem a vestibulum faucibus.',
      stats: [
        { label: 'Milestones', value: '05' },
        { label: 'Orientation', value: 'Linear' },
        { label: 'Media', value: 'Mixed' }
      ],
      cards: [
        { title: 'Milestone card', detail: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.', state: 'Phase 01' },
        { title: 'Evidence slot', detail: 'Suspendisse vulputate felis at justo cursus porttitor.', state: 'Media ready' },
        { title: 'Process insight', detail: 'Vestibulum faucibus sapien sit amet sapien molestie mollis.', state: 'Callout note' }
      ],
      checkpoints: [
        'Horizontal and vertical timeline variants for different content densities',
        'Milestone cards with room for media, metrics, and learner notes',
        'Orientation cues that keep dense sequences easy to scan'
      ]
    },
    info: {
      bestFor: [
        'History, process training, onboarding journeys, and transformation stories',
        'Modules where sequence and timing matter more than free exploration',
        'Executive demos that need clear before-and-after storytelling'
      ],
      patterns: [
        'Milestones, connected steps, process ladders, and expandable evidence cards',
        'Storytelling layouts that support concise copy and layered detail',
        'Clear desktop-to-mobile adaptations for dense chronological content'
      ],
      buildNotes: [
        'Keep milestones as structured data to support variant layouts later',
        'Plan for overflow handling when copy length or media depth increases',
        'Use consistent connectors and spacing tokens to keep timelines polished'
      ]
    }
  },
  {
    id: 'video-audio',
    label: 'Video & Audio',
    icon: 'videotape',
    eyebrow: 'Media-rich learning',
    description: 'Media players, transcripts, chaptering, and layered listening or viewing prompts.',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque ut tellus a nulla finibus blandit.',
    tint: 'var(--tone-orange)',
    maturity: 'Media baseline',
    sampleCount: 6,
    preview: {
      stageLabel: 'Media chapter player',
      headline: 'Media-first layouts that balance playback, guidance, and supporting context.',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed malesuada luctus lorem, nec efficitur mauris tristique sit amet.',
      stats: [
        { label: 'Captions', value: 'On' },
        { label: 'Chapters', value: '04' },
        { label: 'Transcript', value: 'Docked' }
      ],
      cards: [
        { title: 'Playback frame', detail: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.', state: 'Primary media' },
        { title: 'Transcript panel', detail: 'Etiam tristique sem id lorem volutpat, eu luctus justo vulputate.', state: 'Synchronized' },
        { title: 'Reflection cue', detail: 'Pellentesque lacinia mauris non ipsum egestas, ut feugiat sem finibus.', state: 'Pause point' }
      ],
      checkpoints: [
        'Media layouts with transcript, notes, and chapter navigation',
        'Pause-and-reflect states for guided viewing and listening',
        'Placeholder player surface ready for real embeds or custom players later'
      ]
    },
    info: {
      bestFor: [
        'Narrated explainers, interviews, demos, and observational practice',
        'Learning content where transcript access and pause prompts matter',
        'Showcases that need to preview media without shipping final assets yet'
      ],
      patterns: [
        'Video frames, audio states, chapter lists, and synchronized side panels',
        'Time-based prompts that can evolve into assessments or annotations',
        'Layouts that keep transcript access visible without overwhelming the stage'
      ],
      buildNotes: [
        'Keep media chrome modular so providers can be swapped later',
        'Model chapters and transcript snippets as data for easy iteration',
        'Design the shell to support poster images before real media is available'
      ]
    }
  },
  {
    id: 'gamification',
    label: 'Gamification',
    icon: 'gamepad2',
    eyebrow: 'Motivation systems',
    description: 'Rewards, progress loops, challenge states, and light game mechanics for engagement.',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec convallis urna sed sapien maximus scelerisque.',
    tint: 'var(--tone-lime)',
    maturity: 'Engagement pack',
    sampleCount: 5,
    preview: {
      stageLabel: 'Challenge loop',
      headline: 'Lightweight mechanics that lift momentum without overpowering the learning objective.',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam tincidunt, lorem a commodo egestas, erat lectus interdum lectus.',
      stats: [
        { label: 'Streak', value: '08' },
        { label: 'Rewards', value: 'Tiered' },
        { label: 'Energy', value: 'High' }
      ],
      cards: [
        { title: 'Challenge tile', detail: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.', state: 'Active objective' },
        { title: 'Reward state', detail: 'In bibendum neque eget dui blandit, sit amet volutpat velit interdum.', state: 'Badge unlock' },
        { title: 'Progress burst', detail: 'Ut sed ligula a nibh pulvinar laoreet eu vitae leo.', state: 'Momentum cue' }
      ],
      checkpoints: [
        'Progress loops for streaks, badges, milestone unlocks, and challenge chains',
        'Balanced visual energy that still feels credible in a corporate context',
        'Optional reward surfaces that can be turned up or down per audience'
      ]
    },
    info: {
      bestFor: [
        'Sales enablement, onboarding, and participation-driven learning campaigns',
        'Audiences that benefit from visible momentum and recognition',
        'Demo environments where engagement mechanics need a polished shell'
      ],
      patterns: [
        'Challenge cards, streak meters, badges, unlocks, and milestone bursts',
        'Reward systems tuned for professional settings rather than arcade aesthetics',
        'Subtle celebratory motion that remains brand-safe and accessible'
      ],
      buildNotes: [
        'Keep scoring and reward logic abstracted so mechanics stay optional',
        'Use design tokens for celebration intensity and color behavior',
        'Plan accessible equivalents for non-color reward states and success cues'
      ]
    }
  },
  {
    id: 'simulations',
    label: 'Simulations',
    icon: 'workflow',
    eyebrow: 'Practice environments',
    description: 'Hands-on procedural practice, guided tasks, and simulated systems for applied learning.',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi placerat erat eget dui posuere, nec ultrices mauris viverra.',
    tint: 'var(--tone-indigo)',
    maturity: 'Practice shell',
    sampleCount: 4,
    preview: {
      stageLabel: 'Task simulation',
      headline: 'Controlled practice spaces that help learners rehearse before real-world application.',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent faucibus eros vel mi convallis, vitae eleifend purus lacinia.',
      stats: [
        { label: 'Tasks', value: '03' },
        { label: 'Guidance', value: 'Scaffolded' },
        { label: 'Recovery', value: 'Enabled' }
      ],
      cards: [
        { title: 'Task console', detail: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.', state: 'Primary workspace' },
        { title: 'Step coach', detail: 'Maecenas mattis lorem vitae nisl aliquet, nec fringilla mi aliquet.', state: 'Guided mode' },
        { title: 'Result panel', detail: 'Fusce ornare sapien eget magna dignissim, a faucibus nibh pretium.', state: 'Performance recap' }
      ],
      checkpoints: [
        'Guided and open practice modes with recovery-friendly task flow',
        'Space for system chrome, prompts, evidence, and performance summaries',
        'Structure ready for branching, scoring, or embedded media support later'
      ]
    },
    info: {
      bestFor: [
        'Systems training, role practice, process rehearsal, and applied assessments',
        'Projects where procedural confidence matters more than passive recall',
        'Showcases that need to demonstrate depth without building real integrations yet'
      ],
      patterns: [
        'Task stages, guided prompts, evidence panels, and post-task summaries',
        'Simulation shells that can host screenshots, faux UI, or embedded tools',
        'Recovery and retry patterns that keep errors constructive'
      ],
      buildNotes: [
        'Separate shell layout from simulated content payloads for future expansion',
        'Plan for large viewport needs while keeping mobile summary states usable',
        'Expose coaching intensity and scoring behavior through configuration'
      ]
    }
  },
  {
    id: 'reflection-activities',
    label: 'Reflection Activities',
    icon: 'notebookPen',
    eyebrow: 'Meaning-making prompts',
    description: 'Journaling, self-assessment, pause prompts, and synthesis activities for deeper learning.',
    blurb: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc accumsan erat sit amet sodales eleifend.',
    tint: 'var(--tone-teal)',
    maturity: 'Depth layer',
    sampleCount: 4,
    preview: {
      stageLabel: 'Reflection journal',
      headline: 'Structured pause points that help learners connect ideas to action and context.',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin aliquet congue ultricies. Integer ultrices tellus non sem pulvinar.',
      stats: [
        { label: 'Prompts', value: '03' },
        { label: 'Mode', value: 'Private' },
        { label: 'Save state', value: 'Draft' }
      ],
      cards: [
        { title: 'Guided prompt', detail: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.', state: 'Prompt 01' },
        { title: 'Response field', detail: 'Phasellus sit amet nibh at est rhoncus egestas vitae eget lorem.', state: 'Expandable' },
        { title: 'Synthesis card', detail: 'Nam pretium sapien in nunc malesuada, et tincidunt ipsum tristique.', state: 'Action takeaway' }
      ],
      checkpoints: [
        'Prompt structures for self-assessment, journaling, and action planning',
        'Draft and revisit states for multi-session reflection experiences',
        'Privacy-aware patterns that still make the activity feel polished and intentional'
      ]
    },
    info: {
      bestFor: [
        'Leadership, wellbeing, coaching, and discussion-based learning programs',
        'Modules that need personal synthesis instead of only objective scoring',
        'Experiences where action planning is a key part of the outcome'
      ],
      patterns: [
        'Reflection prompts, guided writing, private notes, and takeaway cards',
        'Low-pressure layouts that support thoughtful pacing and focus',
        'Structures that can later connect to discussion, export, or mentoring flows'
      ],
      buildNotes: [
        'Keep input states optional so the shell works as a showcase without persistence',
        'Plan keyboard-friendly focus flow around long-form responses',
        'Use copy and spacing tokens to preserve a calm, premium tone across activities'
      ]
    }
  }
];

export const showcaseStats = [
  { label: 'Interaction Categories', value: `${interactionCategories.length}` },
  { label: 'Reusable Preview States', value: '30+' },
  { label: 'Theme Tokens Ready', value: '100%' }
];
