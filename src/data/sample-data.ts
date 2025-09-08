import { RightsTopic, Scenario, ChecklistItem } from '@/types'

// Sample Rights Topics
export const sampleRightsTopics: RightsTopic[] = [
  {
    topicId: 'employment-at-will',
    title: 'At-Will Employment Rights',
    shortDescription: 'Understanding your rights in at-will employment situations',
    detailedContent: `At-will employment means that either you or your employer can end the employment relationship at any time, for any reason, or for no reason at all, with or without notice.

However, there are important exceptions:

**What At-Will Does NOT Mean:**
• Your employer cannot fire you for illegal reasons (discrimination, retaliation)
• You cannot be fired for refusing to break the law
• You cannot be fired for filing a workers' compensation claim
• You cannot be fired for whistleblowing on illegal activities

**Your Rights:**
• Right to receive final paycheck according to state law
• Right to continue health insurance through COBRA
• Right to file for unemployment benefits
• Right to challenge wrongful termination

**What You Can Do:**
• Document any incidents that might suggest illegal firing
• Keep records of your work performance
• Know your state's specific employment laws
• Consult with an employment attorney if you suspect wrongful termination`,
    keywords: ['employment', 'at-will', 'firing', 'termination', 'wrongful termination', 'workplace rights'],
    category: 'employment',
    isPremium: false,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    topicId: 'tenant-rights-eviction',
    title: 'Tenant Rights During Eviction',
    shortDescription: 'Know your rights when facing eviction proceedings',
    detailedContent: `Eviction is a legal process that landlords must follow to remove tenants. You have important rights throughout this process.

**Before Eviction Can Start:**
• Landlord must have legal grounds (non-payment, lease violation, etc.)
• You must receive proper written notice (varies by state, typically 3-30 days)
• Notice must include specific information about the violation

**During Eviction Process:**
• Right to receive court summons and complaint
• Right to appear in court and present your defense
• Right to legal representation
• Right to request reasonable accommodations if you have disabilities

**Possible Defenses:**
• Landlord failed to maintain habitable conditions
• Discriminatory eviction
• Improper notice
• Rent was paid or issue was corrected
• Retaliation for exercising tenant rights

**Emergency Protections:**
• Cannot be locked out without court order
• Cannot have utilities shut off as pressure tactic
• Personal property cannot be disposed of immediately

**Get Help:**
• Contact local tenant rights organizations
• Seek legal aid services
• Document all communications with landlord
• Keep records of rent payments and property conditions`,
    keywords: ['tenant', 'eviction', 'landlord', 'housing', 'rent', 'lease', 'notice'],
    category: 'housing',
    isPremium: true,
    price: 1.00,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    topicId: 'consumer-debt-collection',
    title: 'Consumer Rights Against Debt Collectors',
    shortDescription: 'Protection from abusive debt collection practices',
    detailedContent: `The Fair Debt Collection Practices Act (FDCPA) protects you from abusive, deceptive, and unfair debt collection practices.

**What Debt Collectors CANNOT Do:**
• Call before 8 AM or after 9 PM
• Contact you at work if told not to
• Use threatening, profane, or abusive language
• Falsely claim to be attorneys or government agents
• Threaten arrest or legal action they cannot take
• Discuss your debt with others (except your attorney)

**Your Rights:**
• Right to request debt validation within 30 days
• Right to dispute the debt in writing
• Right to request they stop contacting you
• Right to sue for violations of FDCPA
• Right to report violations to authorities

**What You Should Do:**
• Keep detailed records of all communications
• Request debt validation if you don't recognize the debt
• Never give bank account or payment information over the phone
• Know your state's statute of limitations on debt

**Important Notes:**
• Original creditors are not covered by FDCPA
• You can still owe the debt even if collector violates the law
• Consult with a consumer rights attorney for serious violations`,
    keywords: ['debt', 'collection', 'FDCPA', 'consumer rights', 'harassment', 'validation'],
    category: 'consumer',
    isPremium: false,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    topicId: 'police-encounter-rights',
    title: 'Your Rights During Police Encounters',
    shortDescription: 'Know your constitutional rights when interacting with law enforcement',
    detailedContent: `Understanding your rights during police encounters can protect you and ensure fair treatment.

**Your Constitutional Rights:**
• Right to remain silent (5th Amendment)
• Right to refuse searches without a warrant (4th Amendment)
• Right to an attorney (6th Amendment)
• Right to be free from unreasonable seizure

**During a Traffic Stop:**
• Keep hands visible and follow lawful orders
• You can remain silent beyond providing license/registration
• You can refuse consent to search your vehicle
• Ask "Am I free to leave?" to determine if you're detained

**If You're Arrested:**
• Clearly state: "I invoke my right to remain silent"
• Ask for an attorney immediately
• Do not resist, even if you believe arrest is unlawful
• Remember: anything you say can be used against you

**Important Guidelines:**
• Stay calm and respectful
• Don't argue or become confrontational
• Don't run or physically resist
• Remember details for later legal proceedings

**After the Encounter:**
• Write down everything you remember
• Get contact information from witnesses
• Take photos of any injuries
• Contact an attorney if rights were violated

**Special Situations:**
• Immigration status questions (you may have right to remain silent)
• Home searches (warrant usually required)
• Stop and frisk (must have reasonable suspicion)`,
    keywords: ['police', 'rights', 'arrest', 'search', 'Miranda', 'constitutional', 'traffic stop'],
    category: 'criminal',
    isPremium: true,
    price: 2.00,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
]

// Sample Scenarios
export const sampleScenarios: Scenario[] = [
  {
    scenarioId: 'workplace-harassment',
    title: 'Workplace Harassment Situation',
    triggerKeywords: ['harassment', 'workplace', 'hostile environment', 'discrimination', 'sexual harassment'],
    aiPromptTemplate: `You are helping someone who is experiencing workplace harassment. Provide practical, step-by-step guidance that includes:

1. Immediate safety and documentation steps
2. Internal reporting procedures
3. External reporting options (EEOC, state agencies)
4. Legal protections against retaliation
5. When to consult with an employment attorney

Be empathetic and emphasize that harassment is not acceptable. Include specific timelines for filing complaints and remind them of their rights.

User's situation: {user_query}`,
    checklists: [
      {
        id: 'doc-incidents',
        text: 'Document all incidents with dates, times, witnesses, and details',
        priority: 'high'
      },
      {
        id: 'review-policies',
        text: 'Review company harassment and complaint policies',
        priority: 'high'
      },
      {
        id: 'report-internally',
        text: 'Report to HR or designated complaint officer',
        priority: 'high'
      },
      {
        id: 'keep-records',
        text: 'Keep copies of all communications and reports',
        priority: 'medium'
      },
      {
        id: 'seek-support',
        text: 'Consider counseling or employee assistance programs',
        priority: 'medium'
      },
      {
        id: 'know-retaliation',
        text: 'Understand retaliation protections',
        priority: 'high'
      }
    ],
    rightsReferenced: ['employment-at-will'],
    category: 'employment',
    isPremium: true,
    price: 1.00,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    scenarioId: 'landlord-dispute',
    title: 'Landlord-Tenant Dispute',
    triggerKeywords: ['landlord', 'tenant', 'rent', 'repairs', 'deposit', 'lease', 'eviction'],
    aiPromptTemplate: `You are helping someone with a landlord-tenant dispute. Provide guidance that covers:

1. Understanding lease terms and tenant rights
2. Proper procedures for requesting repairs
3. Rent withholding laws (if applicable)
4. Security deposit rights
5. Documentation and communication strategies
6. When to contact local housing authorities
7. Legal resources and tenant organizations

Focus on state-specific laws when possible and emphasize the importance of written communication.

User's situation: {user_query}`,
    checklists: [
      {
        id: 'review-lease',
        text: 'Review lease agreement for relevant terms',
        priority: 'high'
      },
      {
        id: 'document-issues',
        text: 'Document problems with photos and written records',
        priority: 'high'
      },
      {
        id: 'written-notice',
        text: 'Send written notice to landlord about issues',
        priority: 'high'
      },
      {
        id: 'know-local-laws',
        text: 'Research local tenant protection laws',
        priority: 'medium'
      },
      {
        id: 'contact-authorities',
        text: 'Contact housing authorities if needed',
        priority: 'medium'
      },
      {
        id: 'seek-legal-aid',
        text: 'Contact tenant rights organizations or legal aid',
        priority: 'low'
      }
    ],
    rightsReferenced: ['tenant-rights-eviction'],
    category: 'housing',
    isPremium: false,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    scenarioId: 'debt-collector-harassment',
    title: 'Debt Collector Harassment',
    triggerKeywords: ['debt collector', 'harassment', 'calls', 'threats', 'FDCPA', 'collection'],
    aiPromptTemplate: `You are helping someone dealing with debt collector harassment. Provide guidance on:

1. Understanding FDCPA rights and protections
2. How to document violations
3. Steps to stop unwanted contact
4. Debt validation process
5. Filing complaints with authorities
6. When to consult with a consumer rights attorney
7. Protecting against scam collectors

Be clear about what collectors can and cannot do, and emphasize the importance of written communication.

User's situation: {user_query}`,
    checklists: [
      {
        id: 'document-calls',
        text: 'Keep detailed log of all collector communications',
        priority: 'high'
      },
      {
        id: 'request-validation',
        text: 'Request debt validation in writing within 30 days',
        priority: 'high'
      },
      {
        id: 'know-rights',
        text: 'Review FDCPA rights and protections',
        priority: 'high'
      },
      {
        id: 'stop-contact',
        text: 'Send cease communication letter if desired',
        priority: 'medium'
      },
      {
        id: 'file-complaints',
        text: 'File complaints with CFPB and state attorney general',
        priority: 'medium'
      },
      {
        id: 'verify-debt',
        text: 'Verify debt is yours and within statute of limitations',
        priority: 'low'
      }
    ],
    rightsReferenced: ['consumer-debt-collection'],
    category: 'consumer',
    isPremium: true,
    price: 1.00,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    scenarioId: 'police-traffic-stop',
    title: 'Traffic Stop Encounter',
    triggerKeywords: ['traffic stop', 'police', 'pulled over', 'search', 'rights', 'arrest'],
    aiPromptTemplate: `You are helping someone understand their rights during a traffic stop. Provide guidance on:

1. How to behave during the stop for safety
2. What information you must provide
3. Your right to refuse searches
4. When you can leave
5. What to do if arrested
6. How to document the encounter
7. Steps to take if rights were violated

Emphasize safety, compliance with lawful orders, and knowing when to assert rights respectfully.

User's situation: {user_query}`,
    checklists: [
      {
        id: 'stay-calm',
        text: 'Remain calm and keep hands visible',
        priority: 'high'
      },
      {
        id: 'provide-documents',
        text: 'Provide license, registration, and insurance when requested',
        priority: 'high'
      },
      {
        id: 'exercise-silence',
        text: 'You can remain silent beyond required information',
        priority: 'medium'
      },
      {
        id: 'refuse-search',
        text: 'You can refuse consent to search your vehicle',
        priority: 'medium'
      },
      {
        id: 'ask-free-to-leave',
        text: 'Ask "Am I free to leave?" to clarify your status',
        priority: 'medium'
      },
      {
        id: 'document-encounter',
        text: 'Write down details immediately after the stop',
        priority: 'low'
      }
    ],
    rightsReferenced: ['police-encounter-rights'],
    category: 'criminal',
    isPremium: false,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
]

// Common legal categories for quick access
export const legalCategories = [
  {
    id: 'employment',
    name: 'Employment Rights',
    description: 'Workplace discrimination, harassment, wrongful termination',
    icon: '💼'
  },
  {
    id: 'housing',
    name: 'Housing Rights',
    description: 'Tenant rights, eviction, landlord disputes',
    icon: '🏠'
  },
  {
    id: 'consumer',
    name: 'Consumer Rights',
    description: 'Debt collection, fraud, unfair practices',
    icon: '🛒'
  },
  {
    id: 'criminal',
    name: 'Criminal Justice',
    description: 'Police encounters, arrests, court proceedings',
    icon: '⚖️'
  },
  {
    id: 'family',
    name: 'Family Law',
    description: 'Divorce, custody, domestic relations',
    icon: '👨‍👩‍👧‍👦'
  },
  {
    id: 'immigration',
    name: 'Immigration',
    description: 'Visa issues, deportation, citizenship',
    icon: '🌍'
  },
  {
    id: 'disability',
    name: 'Disability Rights',
    description: 'ADA compliance, accommodations, discrimination',
    icon: '♿'
  },
  {
    id: 'civil',
    name: 'Civil Rights',
    description: 'Discrimination, voting rights, free speech',
    icon: '✊'
  }
]

// Quick action scenarios for the main interface
export const quickScenarios = [
  {
    id: 'fired-from-job',
    title: 'I was fired from my job',
    description: 'Understand your rights and next steps',
    category: 'employment',
    scenarioId: 'workplace-harassment'
  },
  {
    id: 'eviction-notice',
    title: 'I received an eviction notice',
    description: 'Know your tenant rights and options',
    category: 'housing',
    scenarioId: 'landlord-dispute'
  },
  {
    id: 'debt-collector-calls',
    title: 'Debt collectors keep calling me',
    description: 'Stop harassment and know your rights',
    category: 'consumer',
    scenarioId: 'debt-collector-harassment'
  },
  {
    id: 'pulled-over',
    title: 'I was pulled over by police',
    description: 'Understand your rights during traffic stops',
    category: 'criminal',
    scenarioId: 'police-traffic-stop'
  }
]
