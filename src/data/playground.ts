import type { IconName } from './icons';

export type PreviewContextId =
  | 'retail-training'
  | 'compliance'
  | 'product-knowledge'
  | 'onboarding'
  | 'leadership-development';

export type PreviewContext = {
  id: PreviewContextId;
  label: string;
  description: string;
  tint: string;
  softTint: string;
  accentLabel: string;
};

export type InteractionContextCopy = {
  headline: string;
  summary: string;
  courseUseCase: string;
};

export type LearningInteraction = {
  id: string;
  label: string;
  icon: IconName;
  category: string;
  description: string;
  tint: string;
  interactionType: string;
  difficultyLevel: string;
  purpose: string;
  bestUsedFor: string;
  cognitiveBenefit: string;
  contexts: Record<PreviewContextId, InteractionContextCopy>;
};

export const previewContexts: PreviewContext[] = [
  {
    id: 'retail-training',
    label: 'Retail Training',
    description: 'Contextualize previews for store-floor confidence, customer experience, and product recall.',
    tint: 'var(--context-retail)',
    softTint: 'var(--context-retail-soft)',
    accentLabel: 'Store floor'
  },
  {
    id: 'compliance',
    label: 'Compliance',
    description: 'Shift the story toward policy guidance, decision risk, and required evidence.',
    tint: 'var(--context-compliance)',
    softTint: 'var(--context-compliance-soft)',
    accentLabel: 'Policy clarity'
  },
  {
    id: 'product-knowledge',
    label: 'Product Knowledge',
    description: 'Frame the experience around features, benefits, and confident product explanation.',
    tint: 'var(--context-product)',
    softTint: 'var(--context-product-soft)',
    accentLabel: 'Feature fluency'
  },
  {
    id: 'onboarding',
    label: 'Onboarding',
    description: 'Use the previews as first-week guidance for systems, expectations, and role readiness.',
    tint: 'var(--context-onboarding)',
    softTint: 'var(--context-onboarding-soft)',
    accentLabel: 'Ramp-up'
  },
  {
    id: 'leadership-development',
    label: 'Leadership Development',
    description: 'Elevate the copy toward coaching, judgment, communication, and team decision-making.',
    tint: 'var(--context-leadership)',
    softTint: 'var(--context-leadership-soft)',
    accentLabel: 'Coaching lens'
  }
];

export const playgroundInteractions: LearningInteraction[] = [
  {
    id: 'hotspot-interaction',
    label: 'Hotspot Interaction',
    icon: 'mousePointerClick',
    category: 'Guided exploration',
    description: 'Clickable hotspots that reveal layered explanations inside a visual scene.',
    tint: 'var(--tone-sky)',
    interactionType: 'Exploratory reveal',
    difficultyLevel: 'Medium',
    purpose: 'Helps learners inspect a visual environment in a structured but self-paced way.',
    bestUsedFor: 'Product tours, annotated environments, store walkthroughs, and equipment familiarization.',
    cognitiveBenefit: 'Supports visual attention, spatial memory, and chunked discovery without overloading the screen.',
    contexts: {
      'retail-training': {
        headline: 'Explore the premium denim wall and reveal key merchandising cues.',
        summary: 'Learners can inspect focal points, signage, and styling details to understand what great execution looks like on the sales floor.',
        courseUseCase: 'Use inside a retail standards module to teach fixture setup, promotional focus, and customer navigation cues.'
      },
      compliance: {
        headline: 'Inspect the branch environment to identify high-risk compliance touchpoints.',
        summary: 'Hotspots reveal signage requirements, documentation handling, and visible policy reminders in a calm, guided format.',
        courseUseCase: 'Use in policy walkthroughs where learners must spot missing controls before beginning a formal assessment.'
      },
      'product-knowledge': {
        headline: 'Reveal key product features across the hero display and accessory callouts.',
        summary: 'Each hotspot surfaces feature language, differentiation points, and suggested talking tracks for confident explanation.',
        courseUseCase: 'Use when launching a new range and needing a quick visual guide for benefits, specs, and cross-sell cues.'
      },
      onboarding: {
        headline: 'Introduce new hires to the workspace with guided orientation hotspots.',
        summary: 'Learners can orient themselves to systems, team zones, and first-day support prompts without needing a live walkthrough.',
        courseUseCase: 'Use in early onboarding to reduce uncertainty and make key locations or systems feel immediately familiar.'
      },
      'leadership-development': {
        headline: 'Explore the team environment and reveal coaching moments hidden in plain sight.',
        summary: 'The hotspots frame observational learning, helping leaders notice cues that impact performance, morale, and communication.',
        courseUseCase: 'Use in coaching modules that teach managers how to read environments before responding to team challenges.'
      }
    }
  },
  {
    id: 'flip-reveal-cards',
    label: 'Flip Reveal Cards',
    icon: 'layers3',
    category: 'Layered recall',
    description: 'Cards that invite learners to reveal answers, benefits, or deeper explanations.',
    tint: 'var(--tone-rose)',
    interactionType: 'Card reveal',
    difficultyLevel: 'Low',
    purpose: 'Encourages active recall by letting learners test themselves before revealing the supporting information.',
    bestUsedFor: 'Key terms, feature-benefit pairings, objection handling, and bite-sized reinforcement moments.',
    cognitiveBenefit: 'Strengthens recall, creates lightweight desirable difficulty, and turns passive reading into active checking.',
    contexts: {
      'retail-training': {
        headline: 'Flip the cards to connect customer cues with high-impact selling behaviors.',
        summary: 'The preview reframes each card as a floor-ready moment: what the customer says, what the associate should notice, and how to respond.',
        courseUseCase: 'Use for quick practice on service cues, styling prompts, or cross-sell language during sales readiness training.'
      },
      compliance: {
        headline: 'Reveal the policy rationale behind each frontline decision point.',
        summary: 'Cards let learners guess the correct control or rule first, then uncover the explanation and consequence language.',
        courseUseCase: 'Use as a pre-assessment refresher before formal policy checks or annual compliance recertification.'
      },
      'product-knowledge': {
        headline: 'Flip features into benefits, then into memorable customer language.',
        summary: 'Each card helps learners rehearse concise explanations that feel usable in conversation rather than scripted.',
        courseUseCase: 'Use for launch support when teams need a quick way to internalize features, differentiators, and proof points.'
      },
      onboarding: {
        headline: 'Turn first-week essentials into low-pressure reveal moments.',
        summary: 'New hires can check what they know about tools, norms, and role expectations before seeing the answer.',
        courseUseCase: 'Use in onboarding boosters that build familiarity with systems, vocabulary, and common process shortcuts.'
      },
      'leadership-development': {
        headline: 'Reveal the thinking behind stronger coaching responses.',
        summary: 'The card flow supports reflective comparison between instinctive reactions and more intentional leadership moves.',
        courseUseCase: 'Use in leadership labs to practice feedback framing, delegation choices, and conversation prep.'
      }
    }
  },
  {
    id: 'accordion-learning-block',
    label: 'Accordion Learning Block',
    icon: 'rows3',
    category: 'Progressive disclosure',
    description: 'Expandable learning sections that keep dense information organized and scan-friendly.',
    tint: 'var(--tone-emerald)',
    interactionType: 'Expandable content',
    difficultyLevel: 'Low',
    purpose: 'Breaks a complex topic into digestible sections so learners can move from overview to detail intentionally.',
    bestUsedFor: 'Policies, process explanations, FAQ-style content, and layered concept teaching.',
    cognitiveBenefit: 'Reduces cognitive overload, supports learner control, and improves scanability of dense content.',
    contexts: {
      'retail-training': {
        headline: 'Open each section to unpack the service sequence on the shop floor.',
        summary: 'The accordion keeps standards, example language, and visual cues grouped without forcing learners through a long wall of text.',
        courseUseCase: 'Use in service standards or store operations modules where teams need fast reference plus optional depth.'
      },
      compliance: {
        headline: 'Expand each policy section only when more detail is needed.',
        summary: 'The structure keeps mandatory guidance tidy while still allowing evidence notes, exceptions, and reminders to sit close by.',
        courseUseCase: 'Use for policy explainers where quick scanning matters but the full rule set still needs to be accessible.'
      },
      'product-knowledge': {
        headline: 'Organize product stories into specs, benefits, and comparison talking points.',
        summary: 'Learners can open the layer they need in the moment, making product information feel easier to absorb and rehearse.',
        courseUseCase: 'Use as an explainer companion for collections, categories, or high-consideration items with multiple proof points.'
      },
      onboarding: {
        headline: 'Let new hires expand only the parts of the role journey they need right now.',
        summary: 'This keeps day-one content approachable while still holding deeper explanation close at hand.',
        courseUseCase: 'Use in onboarding guides where process steps, contacts, and expectations need to stay easy to revisit.'
      },
      'leadership-development': {
        headline: 'Progressively unpack coaching frameworks and conversation prompts.',
        summary: 'The accordion makes reflective models feel lighter by revealing nuance only as the learner is ready for it.',
        courseUseCase: 'Use for leadership frameworks, team rituals, and difficult-conversation guides that benefit from layered depth.'
      }
    }
  },
  {
    id: 'tabs-content-block',
    label: 'Tabs Content Block',
    icon: 'layoutDashboard',
    category: 'Structured comparison',
    description: 'Tabbed content areas for organized switching between related learning states.',
    tint: 'var(--tone-indigo)',
    interactionType: 'Tabbed interface',
    difficultyLevel: 'Medium',
    purpose: 'Presents multiple related perspectives without sending learners away from the current context.',
    bestUsedFor: 'Compare-and-contrast content, role views, phased processes, and multi-state explainers.',
    cognitiveBenefit: 'Improves orientation, keeps context stable, and helps learners compare categories with lower navigation friction.',
    contexts: {
      'retail-training': {
        headline: 'Switch between service moments, merchandising cues, and conversion tactics.',
        summary: 'Tabs keep related selling information in one place so learners can compare what changes across different customer moments.',
        courseUseCase: 'Use for role-play prep where associates need to review discovery, recommendation, and close behaviors quickly.'
      },
      compliance: {
        headline: 'Move between policy principles, examples, and required evidence.',
        summary: 'The tabbed format supports structured comparison without making policy content feel intimidating or sprawling.',
        courseUseCase: 'Use in policy interpretation modules where learners need examples, rules, and escalation guidance side by side.'
      },
      'product-knowledge': {
        headline: 'Compare features, benefits, and competitor positioning in one contained block.',
        summary: 'Learners can shift views without losing the overarching product frame, which supports confident recall in conversation.',
        courseUseCase: 'Use in product enablement when teams need concise switching between technical details and customer-facing messaging.'
      },
      onboarding: {
        headline: 'Organize first-week knowledge into role basics, systems, and support channels.',
        summary: 'Tabs help new hires build a mental map of the essentials without being overwhelmed by everything at once.',
        courseUseCase: 'Use for structured onboarding pages that need to keep critical resources close but clearly separated.'
      },
      'leadership-development': {
        headline: 'Shift between self-reflection, team observation, and coaching actions.',
        summary: 'The format supports thoughtful comparison between lenses rather than forcing leaders into a single linear explanation.',
        courseUseCase: 'Use for manager enablement where leaders must interpret a situation from multiple perspectives before acting.'
      }
    }
  },
  {
    id: 'scenario-decision-card',
    label: 'Scenario Decision Card',
    icon: 'gitBranch',
    category: 'Judgment practice',
    description: 'Decision-led scenario cards that surface outcomes, rationale, and coaching feedback.',
    tint: 'var(--tone-violet)',
    interactionType: 'Scenario choice',
    difficultyLevel: 'Medium',
    purpose: 'Provides low-friction practice in making choices and seeing consequence before the stakes are real.',
    bestUsedFor: 'Service conversations, coaching practice, safety decisions, and ethical judgment scenarios.',
    cognitiveBenefit: 'Builds situational judgment, strengthens consequence mapping, and promotes reflective decision-making.',
    contexts: {
      'retail-training': {
        headline: 'Respond to a customer hesitation moment and see the service impact unfold.',
        summary: 'The card turns a small store-floor decision into a meaningful practice moment with clear consequence and coaching.',
        courseUseCase: 'Use in sales readiness where associates must choose between transactional and consultative responses.'
      },
      compliance: {
        headline: 'Choose the safest action when policy pressure and urgency collide.',
        summary: 'The preview emphasizes risk awareness and shows how even small shortcuts can cascade into larger issues.',
        courseUseCase: 'Use in compliance training to rehearse escalation, documentation, and ethical decision pathways.'
      },
      'product-knowledge': {
        headline: 'Select the most credible recommendation based on the learner’s product cues.',
        summary: 'The scenario frames better judgment around needs analysis rather than memorized feature lists.',
        courseUseCase: 'Use when teams need practice translating product facts into suitable customer recommendations.'
      },
      onboarding: {
        headline: 'Practice early-job choices before the first real customer or workflow handoff.',
        summary: 'It gives new hires a safe space to build confidence and understand preferred responses before being under pressure.',
        courseUseCase: 'Use in first-month onboarding to rehearse role expectations, support seeking, and common judgment calls.'
      },
      'leadership-development': {
        headline: 'Navigate a coaching conversation and reveal the leadership consequence of each choice.',
        summary: 'The scenario helps leaders compare short-term ease with longer-term trust, clarity, and accountability.',
        courseUseCase: 'Use in management development programs to practice feedback, delegation, and difficult-conversation choices.'
      }
    }
  },
  {
    id: 'timeline-interaction',
    label: 'Timeline Interaction',
    icon: 'timeline',
    category: 'Sequenced learning',
    description: 'Interactive milestone timelines for process journeys, launches, or developmental progression.',
    tint: 'var(--tone-cyan)',
    interactionType: 'Step timeline',
    difficultyLevel: 'Medium',
    purpose: 'Shows sequence and progression clearly while letting learners inspect stages in more detail.',
    bestUsedFor: 'Onboarding journeys, implementation roadmaps, process training, and transformation storytelling.',
    cognitiveBenefit: 'Supports temporal memory, process mapping, and mental organization of multi-step journeys.',
    contexts: {
      'retail-training': {
        headline: 'Trace the customer journey from greeting through styled recommendation and close.',
        summary: 'The timeline turns service flow into a memorable sequence and gives each stage a focused explanation.',
        courseUseCase: 'Use to teach selling sequences, service rituals, and conversion journey touchpoints.'
      },
      compliance: {
        headline: 'Walk through the policy process from trigger to documentation to resolution.',
        summary: 'Learners can inspect each stage in order, which helps policies feel procedural rather than abstract.',
        courseUseCase: 'Use for escalation pathways, incident handling, or audit preparation journeys.'
      },
      'product-knowledge': {
        headline: 'Follow the product story from material origin to key benefits and care guidance.',
        summary: 'The timeline helps learners connect sequence and narrative, which is useful for premium product storytelling.',
        courseUseCase: 'Use in product education where provenance, feature development, or lifecycle matters to the message.'
      },
      onboarding: {
        headline: 'Map the first 30 days into clear, confidence-building milestones.',
        summary: 'The structure reduces ambiguity and shows new hires how progress builds over time.',
        courseUseCase: 'Use as a first-month onboarding roadmap with key checkpoints, support moments, and success signals.'
      },
      'leadership-development': {
        headline: 'Visualize a coaching cycle from observation to feedback to follow-through.',
        summary: 'This makes leadership development feel actionable by showing how one conversation leads into ongoing growth.',
        courseUseCase: 'Use in manager programs to explain recurring leadership rhythms rather than one-off interventions.'
      }
    }
  },
  {
    id: 'knowledge-check',
    label: 'Knowledge Check',
    icon: 'circleHelp',
    category: 'Validation moment',
    description: 'Quick answer checks with immediate feedback and supportive reinforcement.',
    tint: 'var(--tone-plum)',
    interactionType: 'Question and feedback',
    difficultyLevel: 'Low',
    purpose: 'Checks understanding inside the flow of learning without requiring a formal assessment environment.',
    bestUsedFor: 'Module checkpoints, microlearning reinforcement, recaps, and confidence pulses.',
    cognitiveBenefit: 'Strengthens retrieval practice, supports confidence calibration, and reinforces key distinctions quickly.',
    contexts: {
      'retail-training': {
        headline: 'Check whether the learner can spot the strongest service move in context.',
        summary: 'The quiz moment reinforces practical judgement with immediate coaching language instead of only right-or-wrong scoring.',
        courseUseCase: 'Use in service and sales modules to validate decision confidence before moving into the next scenario.'
      },
      compliance: {
        headline: 'Confirm understanding of a policy distinction before risk compounds.',
        summary: 'Immediate feedback helps the learner correct misconceptions while the policy context is still fresh.',
        courseUseCase: 'Use after a rule explanation or scenario to reinforce the safest interpretation of policy requirements.'
      },
      'product-knowledge': {
        headline: 'Check whether feature understanding can translate into benefit language.',
        summary: 'The interaction asks for applied understanding, not only memorized terminology.',
        courseUseCase: 'Use in product modules where learners need to choose the best customer-facing explanation of a feature.'
      },
      onboarding: {
        headline: 'Validate essential role knowledge before the learner leaves the lesson.',
        summary: 'This keeps early learning sticky while remaining low-pressure and confidence-building.',
        courseUseCase: 'Use during onboarding to reinforce role basics, contacts, systems, and process expectations.'
      },
      'leadership-development': {
        headline: 'Check whether the learner can identify the most developmental leadership move.',
        summary: 'The feedback focuses on why a choice supports trust, accountability, or growth instead of only naming the right answer.',
        courseUseCase: 'Use in leadership pathways to reinforce feedback models, delegation choices, or coaching priorities.'
      }
    }
  },
  {
    id: 'matching-activity',
    label: 'Matching Activity',
    icon: 'combine',
    category: 'Association building',
    description: 'Interactive matching tasks that connect related terms, ideas, or behaviors.',
    tint: 'var(--tone-orange)',
    interactionType: 'Pairing exercise',
    difficultyLevel: 'Medium',
    purpose: 'Encourages learners to build associations between concepts instead of only reading them in sequence.',
    bestUsedFor: 'Definitions, benefit mapping, process pairs, role-response matching, and terminology drills.',
    cognitiveBenefit: 'Improves recognition, comparison, and associative recall while adding a more active interaction pattern.',
    contexts: {
      'retail-training': {
        headline: 'Match customer cues to the most effective in-the-moment response.',
        summary: 'The activity helps associates connect what they hear on the floor with the service behavior that moves the conversation forward.',
        courseUseCase: 'Use in sales enablement to pair objections, needs, or browsing signals with stronger response strategies.'
      },
      compliance: {
        headline: 'Match policy triggers to the correct required action.',
        summary: 'Learners practice linking situations to the right next step, which builds faster and safer recognition under pressure.',
        courseUseCase: 'Use in policy refreshers to connect scenarios with documentation, escalation, or evidence requirements.'
      },
      'product-knowledge': {
        headline: 'Match feature language to the customer-facing benefit it unlocks.',
        summary: 'The pairing mechanic strengthens the bridge between technical detail and practical explanation.',
        courseUseCase: 'Use in product training to connect materials, functionality, and care requirements with benefits that matter to customers.'
      },
      onboarding: {
        headline: 'Match team tools and workflows to their role in the first-week journey.',
        summary: 'The activity helps new hires create a quick mental map of systems and responsibilities.',
        courseUseCase: 'Use in onboarding to pair systems, channels, and contacts with what they are used for day to day.'
      },
      'leadership-development': {
        headline: 'Match leadership situations to the most useful coaching response.',
        summary: 'This pattern makes leaders compare similar moments and select the response that best serves growth.',
        courseUseCase: 'Use in manager training to reinforce conversation techniques, meeting behaviors, and accountability habits.'
      }
    }
  }
];
