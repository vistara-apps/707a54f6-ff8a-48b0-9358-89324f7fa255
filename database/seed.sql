-- Seed data for Righteous Legal Rights MiniApp
-- Sample legal rights topics and scenarios

-- Insert sample rights topics
INSERT INTO rights_topics (title, short_description, detailed_content, keywords, is_premium, price) VALUES
(
    'Miranda Rights',
    'Understanding your rights when arrested or questioned by police',
    'Miranda rights are a set of warnings that police must give to suspects before interrogating them while in custody. These rights include:

1. **Right to Remain Silent**: You have the right to remain silent. Anything you say can and will be used against you in a court of law.

2. **Right to an Attorney**: You have the right to an attorney. If you cannot afford an attorney, one will be provided for you.

3. **When Miranda Rights Apply**: These rights only apply when you are:
   - In police custody (not free to leave)
   - Being interrogated (questioned about a crime)

4. **What to Do**: 
   - Clearly state "I invoke my right to remain silent"
   - Ask for a lawyer: "I want to speak to an attorney"
   - Do not answer questions until your lawyer arrives

5. **Important Notes**:
   - Police can still arrest you without reading Miranda rights
   - Miranda only affects the admissibility of statements in court
   - Physical evidence can still be used even if Miranda wasn''t read

Remember: Exercise these rights politely but firmly. You cannot be punished for invoking your constitutional rights.',
    ARRAY['miranda', 'arrest', 'police', 'interrogation', 'custody', 'rights', 'attorney', 'lawyer', 'silent'],
    FALSE,
    NULL
),
(
    'Tenant Rights',
    'Know your rights as a renter and how to handle landlord disputes',
    'As a tenant, you have important legal rights that protect you from unfair treatment by landlords:

## Basic Tenant Rights

1. **Right to Habitable Housing**:
   - Property must meet basic health and safety standards
   - Working plumbing, heating, and electrical systems
   - No dangerous conditions (mold, lead paint, structural issues)

2. **Right to Privacy**:
   - Landlord must give 24-48 hours notice before entering (varies by state)
   - Entry only for legitimate reasons (repairs, inspections, emergencies)

3. **Protection from Discrimination**:
   - Cannot be denied housing based on race, religion, gender, disability, family status
   - Fair Housing Act protections apply

4. **Security Deposit Rights**:
   - Deposits must be returned within specified timeframe (usually 30 days)
   - Landlord must provide itemized list of deductions
   - Normal wear and tear cannot be deducted

## What to Do if Rights are Violated

1. **Document Everything**: Take photos, keep records, save communications
2. **Know Your Local Laws**: Tenant rights vary significantly by state and city
3. **Contact Local Tenant Rights Organizations**: Many cities have free legal aid
4. **File Complaints**: Report violations to local housing authorities
5. **Consider Legal Action**: Small claims court for deposit disputes, housing court for habitability issues

## Emergency Situations
- No heat in winter: Contact local emergency services
- No water/electricity: May have right to withhold rent or break lease
- Illegal lockout: Call police, contact tenant rights hotline

Always check your local and state laws, as tenant rights vary significantly by location.',
    ARRAY['tenant', 'landlord', 'rent', 'lease', 'eviction', 'deposit', 'housing', 'habitability', 'privacy'],
    FALSE,
    NULL
),
(
    'Workplace Discrimination',
    'Comprehensive guide to employment rights and reporting violations',
    'Workplace discrimination occurs when an employee is treated unfavorably because of their protected characteristics. Here''s what you need to know:

## Protected Characteristics (Federal Law)
- Race and color
- Religion
- Sex (including pregnancy, gender identity, sexual orientation)
- National origin
- Age (40 and older)
- Disability
- Genetic information

## Types of Discrimination

1. **Direct Discrimination**: Obvious unfair treatment based on protected characteristics
2. **Indirect Discrimination**: Policies that disproportionately affect protected groups
3. **Harassment**: Unwelcome conduct that creates a hostile work environment
4. **Retaliation**: Punishment for reporting discrimination or participating in investigations

## Examples of Workplace Discrimination
- Being passed over for promotion due to race or gender
- Receiving different pay for the same work
- Hostile work environment due to religion or sexual orientation
- Being fired after reporting discrimination
- Pregnancy-related discrimination

## Steps to Take

### 1. Document Everything
- Keep detailed records of incidents (dates, times, witnesses)
- Save emails, texts, and other communications
- Note any witnesses to discriminatory behavior

### 2. Follow Company Procedures
- Report to HR or management (if safe to do so)
- Follow your company''s complaint process
- Keep copies of all reports filed

### 3. File External Complaints
- **EEOC (Equal Employment Opportunity Commission)**: File within 180-300 days
- **State Civil Rights Agencies**: May have different deadlines
- **Department of Labor**: For wage and hour violations

### 4. Seek Legal Help
- Contact employment attorneys for serious cases
- Many offer free consultations
- Legal aid organizations may provide free help

## Retaliation Protection
It''s illegal for employers to retaliate against you for:
- Filing a discrimination complaint
- Participating in an investigation
- Opposing discriminatory practices
- Requesting reasonable accommodations

## Important Deadlines
- EEOC complaints: 180-300 days from incident
- State agencies: Varies by state
- Don''t wait - file as soon as possible

Remember: You have the right to a workplace free from discrimination and harassment.',
    ARRAY['workplace', 'discrimination', 'harassment', 'eeoc', 'employment', 'retaliation', 'civil rights', 'protected class'],
    TRUE,
    2.99
),
(
    'Consumer Protection',
    'Your rights when making purchases and dealing with fraud',
    'Consumer protection laws safeguard your rights when purchasing goods and services. Here''s what you need to know:

## Key Consumer Rights

1. **Right to Safety**: Products must be safe for intended use
2. **Right to Information**: Clear, accurate product information and pricing
3. **Right to Choose**: Access to competitive markets
4. **Right to be Heard**: Ability to file complaints and seek redress

## Common Consumer Issues

### Defective Products
- **Warranty Rights**: Implied and express warranties protect you
- **Lemon Laws**: Special protections for defective vehicles
- **Product Liability**: Manufacturers liable for dangerous products

### Fraudulent Practices
- **False Advertising**: Misleading claims about products/services
- **Bait and Switch**: Advertising one product, selling another
- **Identity Theft**: Unauthorized use of personal information
- **Phishing Scams**: Fake emails/websites stealing information

### Billing and Payment Issues
- **Credit Card Protections**: Dispute unauthorized charges
- **Fair Debt Collection**: Limits on how debts can be collected
- **Automatic Renewals**: Right to cancel subscriptions

## Steps to Protect Yourself

### Before Purchasing
1. Research the company and product
2. Read reviews and ratings
3. Understand return/refund policies
4. Keep all receipts and documentation

### If Problems Occur
1. **Contact the Business First**: Give them a chance to resolve the issue
2. **Document Everything**: Keep records of all communications
3. **File Complaints**: 
   - Better Business Bureau (BBB)
   - State Attorney General''s office
   - Federal Trade Commission (FTC)
   - Consumer Financial Protection Bureau (CFPB)

### For Serious Issues
- **Small Claims Court**: For monetary disputes under certain amounts
- **Class Action Lawsuits**: Join with other affected consumers
- **Legal Representation**: Hire an attorney for complex cases

## Online Shopping Rights
- **Right to Cancel**: Many states have "cooling off" periods
- **Shipping Protections**: Rules about delivery timeframes
- **Privacy Rights**: How your data can be used

## Credit and Financial Protections
- **Fair Credit Reporting Act**: Rights regarding credit reports
- **Truth in Lending**: Clear disclosure of loan terms
- **Equal Credit Opportunity**: Protection from credit discrimination

## Red Flags to Watch For
- Pressure to "act now"
- Requests for upfront payments
- No physical address or contact information
- Prices that seem too good to be true
- Unsolicited offers via phone/email

Stay informed and trust your instincts - if something feels wrong, investigate before proceeding.',
    ARRAY['consumer', 'fraud', 'warranty', 'refund', 'scam', 'identity theft', 'credit', 'ftc', 'protection'],
    TRUE,
    1.99
);

-- Insert sample scenarios
INSERT INTO scenarios (title, trigger_keywords, ai_prompt_template, checklists, rights_referenced, is_premium, price) VALUES
(
    'Traffic Stop Interaction',
    ARRAY['traffic stop', 'police stop', 'pulled over', 'driving', 'car', 'vehicle', 'officer'],
    'You are a legal rights assistant helping someone who has been pulled over by police during a traffic stop. Provide step-by-step guidance on how to interact safely and legally with law enforcement during this encounter. Focus on constitutional rights, de-escalation, and protecting oneself legally. The user''s situation: {scenario}',
    '[
        "Pull over safely and turn off the engine",
        "Keep hands visible on the steering wheel",
        "Wait for officer to approach your vehicle",
        "Be polite and respectful in all interactions",
        "Provide license, registration, and insurance when requested",
        "You have the right to remain silent beyond basic identification",
        "Do not consent to vehicle searches unless required by law",
        "If arrested, clearly invoke your right to an attorney",
        "Document the encounter if possible (time, location, badge number)",
        "Contact a lawyer if you believe your rights were violated"
    ]',
    ARRAY['Fourth Amendment', 'Right to remain silent', 'Right to refuse searches', 'Miranda rights'],
    FALSE,
    NULL
),
(
    'Eviction Notice Response',
    ARRAY['eviction', 'eviction notice', 'landlord', 'rent', 'lease', 'housing', 'tenant'],
    'You are a legal rights assistant helping a tenant who has received an eviction notice. Provide comprehensive guidance on their rights, options, and immediate steps to take. Focus on tenant protections, legal deadlines, and available resources. The tenant''s situation: {scenario}',
    '[
        "Read the eviction notice carefully and note all deadlines",
        "Determine the type of eviction (non-payment, lease violation, no-cause)",
        "Check if the notice follows proper legal format and timing",
        "Gather all relevant documents (lease, rent receipts, communications)",
        "Contact local tenant rights organizations immediately",
        "Consider whether you have valid defenses to the eviction",
        "Respond to the notice within the required timeframe",
        "Attend all court hearings if the case proceeds",
        "Explore options for emergency rental assistance",
        "Document any landlord violations or harassment"
    ]',
    ARRAY['Tenant rights', 'Due process', 'Habitability rights', 'Anti-retaliation protections'],
    TRUE,
    4.99
),
(
    'Workplace Harassment',
    ARRAY['workplace harassment', 'sexual harassment', 'hostile work environment', 'discrimination', 'work', 'job', 'boss', 'coworker'],
    'You are a legal rights assistant helping someone experiencing workplace harassment. Provide guidance on documenting incidents, reporting procedures, and legal protections. Focus on creating a safe work environment and protecting the person''s rights and career. The workplace situation: {scenario}',
    '[
        "Document every incident with dates, times, locations, and witnesses",
        "Save all relevant communications (emails, texts, voicemails)",
        "Review your employee handbook for reporting procedures",
        "Report harassment to HR or management (if safe to do so)",
        "File a complaint with the EEOC within 180-300 days",
        "Keep copies of all reports and complaints filed",
        "Continue to perform your job duties professionally",
        "Seek support from trusted colleagues or employee assistance programs",
        "Consider consulting with an employment attorney",
        "Know that retaliation for reporting harassment is illegal"
    ]',
    ARRAY['Title VII protections', 'EEOC rights', 'Anti-retaliation laws', 'Hostile work environment'],
    TRUE,
    3.99
);

-- Insert sample user (for testing)
INSERT INTO users (farcaster_profile_id, wallet_address, purchased_content_ids) VALUES
('test_user_123', '0x1234567890123456789012345678901234567890', '{}');

-- Insert sample transaction
INSERT INTO transactions (user_id, content_id, content_type, amount, payment_method, status) 
SELECT 
    u.user_id,
    rt.topic_id,
    'topic',
    rt.price,
    'stripe',
    'completed'
FROM users u, rights_topics rt 
WHERE u.farcaster_profile_id = 'test_user_123' 
AND rt.title = 'Workplace Discrimination'
LIMIT 1;
