import React from 'react';
import LegalPage from './LegalPage';

export default function PrivacyPolicy({ page = null }) {
    return (
        <LegalPage
            title="Privacy and Data Protection Policy"
            lastUpdated="17 December 2026"
            page={page}
            badge={null}
        >
            <div className="space-y-1 text-sm">
                <p><strong>RMS GLOBAL EDUCATION</strong></p>
                <p><strong>Website:</strong> <a href="https://www.rmsglobaleducation.co.uk" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-900 dark:hover:text-white">www.rmsglobaleducation.co.uk</a></p>
                <p><strong>Effective Date:</strong> 17 December 2026</p>
                <p><strong>Jurisdiction:</strong> United Kingdom</p>
            </div>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">1. Introduction and Scope</h2>
            <p>
                RMS Global Education (hereinafter referred to as the “Company”, “we”, “us” or “our”) recognizes the fundamental importance of safeguarding the privacy, confidentiality, integrity and security of personal information entrusted to it.
            </p>
            <p>
                This Privacy and Data Protection Policy establishes the principles and procedures governing the collection, acquisition, processing, storage, disclosure, transmission, retention and disposal of personal data obtained through our website, education consultancy services, student recruitment activities and associated business operations.
            </p>
            <p>
                This Policy applies to prospective students, applicants, existing clients, website visitors, parents, legal guardians, sponsors, institutional representatives, business partners and other individuals whose personal data is processed by the Company.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">2. Legislative and Regulatory Framework</h2>
            <p>
                The Company is committed to processing personal data in accordance with applicable data protection and privacy legislation, including, but not limited to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>The United Kingdom General Data Protection Regulation (UK GDPR);</li>
                <li>The Data Protection Act 2018 (DPA 2018);</li>
                <li>The Privacy and Electronic Communications (EC Directive) Regulations 2003 (PECR);</li>
                <li>The Data (Use and Access) Act 2025;</li>
                <li>Any applicable statutory amendments, subordinate legislation and regulatory requirements.</li>
            </ul>
            <p>
                This Policy is intended to fulfil the applicable transparency and information disclosure obligations prescribed under Articles 12, 13 and 14 of the UK GDPR.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">3. Identity and Responsibilities of the Data Controller</h2>
            <p>
                For the purposes of applicable data protection legislation, <strong>[Full Registered Company Name], trading as RMS Global Education</strong>, acts as the Data Controller in respect of personal data for which it determines the purposes and means of processing.
            </p>
            <p>
                The Company may engage authorised third-party Data Processors to undertake specific processing activities on its behalf, subject to appropriate contractual obligations and data protection safeguards.
            </p>
            <p>
                Where the Company processes personal data exclusively on behalf of an educational institution, its responsibilities shall be determined by the applicable contractual arrangements and statutory obligations.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">4. Definitions and Interpretation</h2>
            <p>For the purposes of this Policy:</p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li><strong>Personal Data</strong> means information relating to an identified or identifiable natural person.</li>
                <li><strong>Data Subject</strong> means an individual to whom the personal data relates.</li>
                <li><strong>Processing</strong> means any operation performed upon personal data, whether manually or by automated means, including collection, recording, organisation, storage, consultation, disclosure, restriction, erasure or destruction.</li>
                <li><strong>Data Controller</strong> means an entity that determines the purposes and means of processing personal data.</li>
                <li><strong>Data Processor</strong> means an entity that processes personal data on behalf of a Data Controller.</li>
                <li><strong>Special Category Data</strong> means personal data subject to enhanced protection pursuant to Article 9 of the UK GDPR.</li>
                <li><strong>Personal Data Breach</strong> means a security incident resulting in accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to, personal data.</li>
            </ul>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">5. Data Protection Principles</h2>
            <p>
                In accordance with Article 5 of the UK GDPR, the Company shall process personal data in accordance with the following fundamental principles:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Lawfulness, fairness and transparency;</li>
                <li>Purpose limitation;</li>
                <li>Data minimisation;</li>
                <li>Accuracy and rectification;</li>
                <li>Storage limitation;</li>
                <li>Integrity and confidentiality;</li>
                <li>Accountability.</li>
            </ul>
            <p>
                Personal data shall be collected for specified, explicit and legitimate purposes and shall not be subject to incompatible further processing except where permitted by applicable legislation.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">6. Categories of Personal Data Collected</h2>
            <p>
                The nature and extent of personal data collected shall depend upon the relevant services requested, the contractual relationship established and the applicable institutional or statutory requirements.
            </p>
            <p>Such information may include the following:</p>

            <h3 className="text-base font-semibold text-slate-900 dark:text-white pt-2">6.1 Identity Data</h3>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Full legal name;</li>
                <li>Date of birth;</li>
                <li>Nationality and citizenship;</li>
                <li>Passport and identification information;</li>
                <li>Immigration and residency status;</li>
                <li>Photographic identification.</li>
            </ul>

            <h3 className="text-base font-semibold text-slate-900 dark:text-white pt-2">6.2 Contact Data</h3>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Residential and correspondence addresses;</li>
                <li>Email addresses;</li>
                <li>Telephone and mobile numbers;</li>
                <li>Emergency contact information;</li>
                <li>Authorised representative details.</li>
            </ul>

            <h3 className="text-base font-semibold text-slate-900 dark:text-white pt-2">6.3 Academic and Professional Data</h3>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Academic qualifications, certificates and transcripts;</li>
                <li>Educational and employment history;</li>
                <li>English language proficiency results;</li>
                <li>Curriculum vitae and personal statements;</li>
                <li>Academic and professional references;</li>
                <li>Course preferences and institutional applications.</li>
            </ul>

            <h3 className="text-base font-semibold text-slate-900 dark:text-white pt-2">6.4 Financial and Transactional Data</h3>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Sponsorship and funding information;</li>
                <li>Financial documentation relevant to applications;</li>
                <li>Payment and transaction records, where applicable;</li>
                <li>Scholarship and financial assistance information.</li>
            </ul>

            <h3 className="text-base font-semibold text-slate-900 dark:text-white pt-2">6.5 Application and Immigration-Related Data</h3>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>University and college application records;</li>
                <li>Admission and enrolment documentation;</li>
                <li>Visa-related records where relevant to the services requested;</li>
                <li>Supporting documentation required by educational institutions.</li>
            </ul>

            <h3 className="text-base font-semibold text-slate-900 dark:text-white pt-2">6.6 Technical and Usage Data</h3>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Internet Protocol (IP) addresses;</li>
                <li>Browser configuration and device identifiers;</li>
                <li>Website interaction and navigation information;</li>
                <li>Access logs and cookie preferences;</li>
                <li>Communications submitted through electronic platforms.</li>
            </ul>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">7. Special Category and Criminal Offence Data</h2>
            <p>
                Where strictly necessary and legally permissible, the Company may process Special Category Data, including information relating to health conditions, disabilities or accessibility requirements.
            </p>
            <p>
                Such processing shall be undertaken only where an appropriate lawful basis under Article 6, together with a relevant condition under Article 9 of the UK GDPR, has been established.
            </p>
            <p>
                Where applicable, additional safeguards prescribed under the Data Protection Act 2018 shall be implemented.
            </p>
            <p>
                Criminal conviction and offence data shall not be processed unless the requirements of Article 10 of the UK GDPR and relevant provisions of the Data Protection Act 2018 have been satisfied.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">8. Methods and Sources of Data Collection</h2>
            <p>Personal data may be obtained directly or indirectly through:</p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Website registration and enquiry forms;</li>
                <li>Consultancy appointments and interviews;</li>
                <li>Electronic correspondence, telephone communications and messaging platforms;</li>
                <li>Social media interactions;</li>
                <li>Application forms and supporting documentation;</li>
                <li>Universities, colleges and authorised educational institutions;</li>
                <li>Authorised referral partners, agents, sponsors and representatives;</li>
                <li>Technological mechanisms associated with website functionality.</li>
            </ul>
            <p>
                Where personal information is obtained from third-party sources, the Company shall provide the requisite privacy information within the time limits prescribed by applicable legislation, subject to any lawful exemption.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">9. Lawful Basis for Processing</h2>
            <p>
                The Company shall identify an appropriate lawful basis for each relevant processing activity pursuant to Article 6 of the UK GDPR.
            </p>

            <h3 className="text-base font-semibold text-slate-900 dark:text-white pt-2">9.1 Performance of a Contract — Article 6(1)(b)</h3>
            <p>
                Processing necessary for the performance of contractual obligations or for taking pre-contractual steps at the request of a Data Subject, including education consultancy, application processing and associated administrative services.
            </p>

            <h3 className="text-base font-semibold text-slate-900 dark:text-white pt-2">9.2 Compliance with Legal Obligations — Article 6(1)(c)</h3>
            <p>
                Processing necessary to discharge statutory, regulatory, taxation, reporting or other legally binding obligations.
            </p>

            <h3 className="text-base font-semibold text-slate-900 dark:text-white pt-2">9.3 Legitimate Interests — Article 6(1)(f)</h3>
            <p>
                Processing necessary for the legitimate commercial and operational interests of the Company, including administrative efficiency, institutional relationship management, fraud prevention, information security and service improvement, subject to appropriate consideration of the rights and freedoms of Data Subjects.
            </p>

            <h3 className="text-base font-semibold text-slate-900 dark:text-white pt-2">9.4 Consent — Article 6(1)(a)</h3>
            <p>
                Processing based upon the freely given, specific, informed and unambiguous consent of the Data Subject, particularly in relation to optional marketing communications and other consent-dependent activities.
            </p>
            <p>
                Consent may be withdrawn at any time without affecting the lawfulness of processing undertaken prior to its withdrawal.
            </p>

            <h3 className="text-base font-semibold text-slate-900 dark:text-white pt-2">9.5 Vital Interests — Article 6(1)(d)</h3>
            <p>
                In exceptional circumstances, processing may be necessary to protect the life or vital interests of the Data Subject or another natural person.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">10. Purposes of Data Processing</h2>
            <p>
                Personal data may be processed for legitimate purposes associated with the Company&apos;s operations, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Providing education consultancy and student recruitment services;</li>
                <li>Assessing academic eligibility and educational requirements;</li>
                <li>Facilitating and administering institutional applications;</li>
                <li>Liaising with universities, colleges and authorised representatives;</li>
                <li>Verifying the authenticity and accuracy of submitted documentation;</li>
                <li>Managing admissions, enrolment and associated correspondence;</li>
                <li>Providing relevant application and pre-arrival assistance;</li>
                <li>Administering contractual relationships and financial transactions;</li>
                <li>Maintaining internal records and operational accountability;</li>
                <li>Preventing fraudulent, unlawful or unauthorised activities;</li>
                <li>Managing complaints, disputes and legal claims;</li>
                <li>Complying with applicable statutory and regulatory requirements;</li>
                <li>Conducting lawful marketing and promotional activities.</li>
            </ul>
            <p>
                Where the provision of personal data constitutes a contractual, statutory or administrative requirement, failure to supply such information may result in the Company&apos;s inability to provide or continue the requested services.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">11. Disclosure and Third-Party Data Sharing</h2>
            <p>
                The Company may disclose personal data to authorised third parties where such disclosure is necessary, proportionate and supported by an appropriate lawful basis.
            </p>
            <p>Such recipients may include:</p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Universities, colleges and higher education institutions;</li>
                <li>Authorised student recruitment and admissions partners;</li>
                <li>Application processing and administrative service providers;</li>
                <li>Information technology, cloud storage and website hosting providers;</li>
                <li>Customer relationship management (CRM) and communication service providers;</li>
                <li>Financial institutions and payment processing providers, where relevant;</li>
                <li>Legal, accounting and professional advisers;</li>
                <li>Government departments, regulatory authorities and law enforcement agencies where disclosure is legally authorised or required.</li>
            </ul>
            <p>
                Third-party Data Processors shall be subject to appropriate contractual provisions pursuant to Article 28 of the UK GDPR.
            </p>
            <p>
                Where recipients act as independent Data Controllers, their processing activities shall be governed by their respective privacy notices and statutory responsibilities.
            </p>
            <p>
                The Company does not sell personal data to third parties.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">12. International Transfers of Personal Data</h2>
            <p>
                Given the international nature of education consultancy and student recruitment services, personal data may be transferred to, accessed from or processed in jurisdictions outside the United Kingdom.
            </p>
            <p>
                Where such processing constitutes a restricted international transfer, the Company shall comply with Chapter V of the UK GDPR and establish an appropriate lawful transfer mechanism.
            </p>
            <p>Such mechanisms may include:</p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Applicable UK adequacy regulations;</li>
                <li>The International Data Transfer Agreement (IDTA);</li>
                <li>The UK Addendum to the European Commission&apos;s Standard Contractual Clauses;</li>
                <li>Other legally recognised safeguards or statutory exceptions.</li>
            </ul>
            <p>
                Where required, appropriate transfer risk assessments shall be undertaken to evaluate the level of protection afforded to personal data in the recipient jurisdiction.
            </p>
            <p>
                Information concerning relevant destination countries, transfer mechanisms and applicable safeguards may be requested from the Company.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">13. Confidentiality and Information Security</h2>
            <p>
                Pursuant to Article 32 of the UK GDPR, the Company shall implement appropriate technical and organisational measures proportionate to the nature, scope, context and risks associated with its processing activities.
            </p>
            <p>Such measures may include, where appropriate:</p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Role-based access controls;</li>
                <li>Secure authentication mechanisms;</li>
                <li>Encryption and pseudonymisation;</li>
                <li>Restricted access to confidential documentation;</li>
                <li>Secure electronic and physical data storage;</li>
                <li>Personnel confidentiality obligations;</li>
                <li>Data backup and recovery procedures;</li>
                <li>Periodic assessment of information security risks.</li>
            </ul>
            <p>
                Personal data shall be accessible only to personnel and authorised third parties with a legitimate operational requirement.
            </p>
            <p>
                Notwithstanding the implementation of reasonable security safeguards, the Company cannot guarantee the absolute security of information transmitted through electronic communication networks.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">14. Personal Data Breach Management</h2>
            <p>
                In the event of a Personal Data Breach, the Company shall assess its nature, severity, scope and potential impact upon the rights and freedoms of affected individuals.
            </p>
            <p>
                Where notification is required under Article 33 of the UK GDPR, the relevant supervisory authority shall be notified within the prescribed statutory timeframe, normally within 72 hours of the Company becoming aware of the breach.
            </p>
            <p>
                Where a breach is likely to result in a high risk to affected individuals, the Company shall communicate relevant information to those individuals in accordance with Article 34, subject to applicable statutory exceptions.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">15. Data Retention, Archiving and Disposal</h2>
            <p>
                Personal data shall not be retained for longer than reasonably necessary to fulfil the purposes for which it was originally collected, unless continued retention is justified by an applicable legal obligation or another lawful purpose.
            </p>
            <p>Retention periods shall be determined with reference to:</p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>The duration and nature of the contractual relationship;</li>
                <li>Application and enrolment requirements;</li>
                <li>Statutory and regulatory record-keeping obligations;</li>
                <li>Applicable limitation periods for legal claims;</li>
                <li>Financial and accounting requirements;</li>
                <li>Complaint resolution and dispute management;</li>
                <li>Legitimate operational requirements.</li>
            </ul>
            <p>
                Upon expiry of the applicable retention period, personal data shall be securely erased, destroyed or irreversibly anonymised, unless further retention is legally justified.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">16. Direct Marketing and Promotional Communications</h2>
            <p>
                Subject to the requirements of the UK GDPR and PECR, the Company may communicate information concerning educational opportunities, institutional admissions, scholarships, promotional events, seminars and related services.
            </p>
            <p>
                Where legally required, prior consent shall be obtained before transmitting unsolicited electronic marketing communications.
            </p>
            <p>
                Where a statutory exception permits marketing without consent, the Company shall ensure that the applicable conditions are satisfied.
            </p>
            <p>
                Data Subjects may withdraw their consent or object to direct marketing at any time.
            </p>
            <p>
                The Company may retain limited suppression records to ensure that marketing preferences and objections continue to be respected.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">17. Cookies and Electronic Tracking Technologies</h2>
            <p>
                The Company&apos;s website may utilise cookies, local storage, tracking technologies and similar electronic mechanisms for legitimate purposes associated with website operation, security, functionality and performance measurement.
            </p>
            <p>Where applicable, such technologies may be categorised as:</p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Strictly necessary cookies;</li>
                <li>Functional and preference cookies;</li>
                <li>Analytical and performance cookies;</li>
                <li>Marketing and advertising cookies.</li>
            </ul>
            <p>
                Consent shall be obtained where required under applicable legislation. Where a statutory exception applies, the Company shall comply with its relevant conditions, including the provision of information and objection mechanisms where required.
            </p>
            <p>
                Further information concerning cookie providers, purposes, retention durations and preference management shall be available through the Company&apos;s separate Cookie Policy.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">18. Automated Decision-Making and Profiling</h2>
            <p>
                Where automated systems are utilised for administrative processing, application screening or analytical purposes, the Company shall ensure that such processing complies with applicable data protection legislation.
            </p>
            <p>
                Where the Company undertakes solely automated decision-making producing legal or similarly significant effects, it shall provide the legally required information regarding the decision-making process, its significance and anticipated consequences.
            </p>
            <p>
                Appropriate statutory safeguards shall be implemented, including mechanisms to obtain human intervention, make representations and challenge relevant decisions, where applicable.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">19. Rights of Data Subjects</h2>
            <p>
                Subject to applicable statutory conditions, restrictions and exemptions, Data Subjects are entitled to exercise the following rights:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
                <li><strong>Right of Access:</strong> To obtain confirmation of processing and access to personal data pursuant to Article 15.</li>
                <li><strong>Right to Rectification:</strong> To request correction or completion of inaccurate or incomplete information pursuant to Article 16.</li>
                <li><strong>Right to Erasure:</strong> To request deletion of personal data in circumstances prescribed by Article 17.</li>
                <li><strong>Right to Restriction:</strong> To request limitation of processing pursuant to Article 18.</li>
                <li><strong>Right to Data Portability:</strong> To receive eligible personal data in an appropriate machine-readable format pursuant to Article 20.</li>
                <li><strong>Right to Object:</strong> To object to relevant processing activities pursuant to Article 21.</li>
                <li><strong>Right to Withdraw Consent:</strong> To withdraw previously granted consent where processing is consent-based.</li>
                <li><strong>Automated Decision-Making Rights:</strong> To exercise applicable statutory safeguards in relation to significant automated decisions.</li>
            </ul>
            <p>
                Data Subjects have an unconditional right to object to the processing of their personal data for direct marketing purposes.
            </p>
            <p>
                The Company may request information reasonably necessary to verify the identity and authority of a person submitting a request.
            </p>
            <p>
                Valid requests shall be addressed within the applicable statutory time limits.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">20. Protection of Children and Vulnerable Individuals</h2>
            <p>
                The Company recognises the enhanced duty of care associated with processing personal data relating to children and vulnerable individuals.
            </p>
            <p>
                Where services are provided to individuals under the age of 18, appropriate safeguards shall be implemented, taking into consideration their age, capacity, privacy expectations and best interests.
            </p>
            <p>
                Parental or legal guardian authorisation shall be obtained where required by applicable legislation or relevant circumstances.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">21. Accuracy and Responsibility for Submitted Information</h2>
            <p>
                Applicants and clients are encouraged to provide accurate, complete and current information throughout their engagement with the Company.
            </p>
            <p>
                Any material changes to previously submitted information should be communicated promptly.
            </p>
            <p>
                The Company reserves the right to request clarification, verification or additional supporting documentation where reasonably necessary to facilitate legitimate processing activities.
            </p>
            <p>
                Nothing in this provision shall diminish the Company&apos;s statutory obligations concerning data accuracy and rectification.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">22. External Websites and Independent Institutions</h2>
            <p>
                The Company&apos;s website may contain hyperlinks or references to independent educational institutions, governmental authorities and third-party platforms.
            </p>
            <p>
                The Company does not control the independent processing activities or privacy practices of such organisations.
            </p>
            <p>
                Data Subjects are encouraged to review the applicable privacy policies and contractual terms of any external organisation before disclosing personal information.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">23. Regulatory Complaints and Dispute Resolution</h2>
            <p>
                Data Subjects who consider that their personal data has been processed unlawfully, unfairly or inconsistently with this Policy may submit a formal data protection complaint directly to the Company.
            </p>
            <p>
                The Company shall acknowledge receipt of such complaints within 30 days, undertake appropriate investigation without undue delay, provide relevant progress updates and communicate the outcome.
            </p>
            <p>
                Data Subjects also retain the statutory right to lodge a complaint with the Information Commissioner&apos;s Office (ICO).
            </p>
            <div className="space-y-1 text-sm">
                <p><strong>Information Commissioner&apos;s Office</strong></p>
                <p>Website: <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-900 dark:hover:text-white">https://ico.org.uk</a></p>
            </div>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">24. Amendments and Policy Review</h2>
            <p>
                The Company reserves the right to amend, revise or update this Policy periodically to reflect legislative developments, regulatory requirements, technological advancements or material changes to its business operations.
            </p>
            <p>
                Where amendments materially affect the processing of personal data, appropriate notification shall be provided in accordance with applicable transparency obligations.
            </p>
            <p>
                The most recent version of this Policy shall remain available through the Company&apos;s official website.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">25. Governing Law</h2>
            <p>
                This Policy shall be interpreted in accordance with applicable data protection legislation in the United Kingdom and, where relevant, the substantive laws of England and Wales.
            </p>
            <p>
                Nothing contained within this Policy shall exclude, restrict or prejudice any mandatory statutory rights, regulatory remedies or legal protections available to Data Subjects.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">26. Contact Information</h2>
            <p>
                All enquiries, data protection requests, privacy-related concerns and formal complaints may be directed to:
            </p>
            <address className="not-italic space-y-1 text-sm">
                <p><strong>RMS Global Education</strong></p>
                <p>106, First Floor, City Gate House</p>
                <p>246–250 Romford Road</p>
                <p>London, E7 9HZ</p>
                <p>United Kingdom</p>
                <p className="pt-2">
                    <strong>Email:</strong>{' '}
                    <a href="mailto:info@rmsglobalrecruitment.co.uk" className="underline hover:text-slate-900 dark:hover:text-white">
                        info@rmsglobalrecruitment.co.uk
                    </a>
                </p>
                <p>
                    <strong>Telephone:</strong>{' '}
                    <a href="tel:+447424771547" className="underline hover:text-slate-900 dark:hover:text-white">
                        +44 7424 771547
                    </a>
                </p>
                <p>
                    <strong>Website:</strong>{' '}
                    <a href="https://www.rmsglobaleducation.co.uk" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-900 dark:hover:text-white">
                        www.rmsglobaleducation.co.uk
                    </a>
                </p>
            </address>
            <p>
                The Company remains committed to maintaining the highest appropriate standards of confidentiality, professional integrity, transparency and responsible data governance throughout its education consultancy operations.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-4">
                © 2026 RMS Global Education. All Rights Reserved.
            </p>
        </LegalPage>
    );
}