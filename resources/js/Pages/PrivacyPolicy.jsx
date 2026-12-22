import React from 'react';
import LegalPage from './LegalPage';

function Section({ number, title, children }) {
    return (
        <section className="pt-8 border-t border-slate-200 dark:border-slate-800 first:border-t-0 first:pt-2 space-y-4">
            <div className="flex items-start gap-3">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white dark:bg-white dark:text-slate-900 mt-0.5">
                    {number}
                </span>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {title}
                </h2>
            </div>
            <div className="space-y-3 text-slate-600 dark:text-slate-300 leading-relaxed sm:pl-10">
                {children}
            </div>
        </section>
    );
}

function InfoCard({ title, children }) {
    return (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-4 space-y-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                {title}
            </h3>
            <div className="text-sm text-slate-600 dark:text-slate-300">
                {children}
            </div>
        </div>
    );
}

function Callout({ children }) {
    return (
        <div className="rounded-xl border-l-4 border-slate-900 dark:border-white bg-slate-100 dark:bg-slate-800/70 px-4 py-3 text-sm text-slate-800 dark:text-slate-100">
            {children}
        </div>
    );
}

export default function PrivacyPolicy({ page = null }) {
    return (
        <LegalPage
            title="Privacy and Data Protection Policy"
            lastUpdated="17 December 2026"
            page={page}
            badge={null}
        >
            {/* Document Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 mb-6">
                <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Organisation
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                        RMS Global Education
                    </p>
                </div>
                <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Website
                    </p>
                    <a
                        href="https://www.rmsglobaleducation.co.uk"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-slate-900 dark:text-white underline underline-offset-2 mt-0.5 inline-block break-all"
                    >
                        rmsglobaleducation.co.uk
                    </a>
                </div>
                <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Effective Date
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                        17 December 2026
                    </p>
                </div>
                <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Jurisdiction
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                        United Kingdom
                    </p>
                </div>
            </div>

            <Section number="1" title="Introduction and Scope">
                <p>
                    RMS Global Education (hereinafter referred to as the “Company”, “we”, “us” or “our”) recognizes the fundamental importance of safeguarding the privacy, confidentiality, integrity and security of personal information entrusted to it.
                </p>
                <p>
                    This Privacy and Data Protection Policy establishes the principles and procedures governing the collection, acquisition, processing, storage, disclosure, transmission, retention and disposal of personal data obtained through our website, education consultancy services, student recruitment activities and associated business operations.
                </p>
                <p>
                    This Policy applies to prospective students, applicants, existing clients, website visitors, parents, legal guardians, sponsors, institutional representatives, business partners and other individuals whose personal data is processed by the Company.
                </p>
            </Section>

            <Section number="2" title="Legislative and Regulatory Framework">
                <p>
                    The Company is committed to processing personal data in accordance with applicable data protection and privacy legislation, including, but not limited to:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm">
                    <li>The United Kingdom General Data Protection Regulation (UK GDPR);</li>
                    <li>The Data Protection Act 2018 (DPA 2018);</li>
                    <li>The Privacy and Electronic Communications (EC Directive) Regulations 2003 (PECR);</li>
                    <li>The Data (Use and Access) Act 2025;</li>
                    <li>Any applicable statutory amendments, subordinate legislation and regulatory requirements.</li>
                </ul>
                <p className="text-sm">
                    This Policy is intended to fulfil the applicable transparency and information disclosure obligations prescribed under Articles 12, 13 and 14 of the UK GDPR.
                </p>
            </Section>

            <Section number="3" title="Identity and Responsibilities of the Data Controller">
                <Callout>
                    For the purposes of applicable data protection legislation, <strong>[Full Registered Company Name], trading as RMS Global Education</strong>, acts as the Data Controller in respect of personal data for which it determines the purposes and means of processing.
                </Callout>
                <p>
                    The Company may engage authorised third-party Data Processors to undertake specific processing activities on its behalf, subject to appropriate contractual obligations and data protection safeguards.
                </p>
                <p>
                    Where the Company processes personal data exclusively on behalf of an educational institution, its responsibilities shall be determined by the applicable contractual arrangements and statutory obligations.
                </p>
            </Section>

            <Section number="4" title="Definitions and Interpretation">
                <p>For the purposes of this Policy:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <InfoCard title="Personal Data">
                        Information relating to an identified or identifiable natural person.
                    </InfoCard>
                    <InfoCard title="Data Subject">
                        An individual to whom the personal data relates.
                    </InfoCard>
                    <InfoCard title="Processing">
                        Any operation performed upon personal data, whether manually or by automated means, including collection, recording, organisation, storage, consultation, disclosure, restriction, erasure or destruction.
                    </InfoCard>
                    <InfoCard title="Data Controller">
                        An entity that determines the purposes and means of processing personal data.
                    </InfoCard>
                    <InfoCard title="Data Processor">
                        An entity that processes personal data on behalf of a Data Controller.
                    </InfoCard>
                    <InfoCard title="Special Category Data">
                        Personal data subject to enhanced protection pursuant to Article 9 of the UK GDPR.
                    </InfoCard>
                    <div className="sm:col-span-2">
                        <InfoCard title="Personal Data Breach">
                            A security incident resulting in accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to, personal data.
                        </InfoCard>
                    </div>
                </div>
            </Section>

            <Section number="5" title="Data Protection Principles">
                <p>
                    In accordance with Article 5 of the UK GDPR, the Company shall process personal data in accordance with the following fundamental principles:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                    {[
                        'Lawfulness, fairness & transparency',
                        'Purpose limitation',
                        'Data minimisation',
                        'Accuracy & rectification',
                        'Storage limitation',
                        'Integrity & confidentiality',
                        'Accountability',
                    ].map((principle) => (
                        <span
                            key={principle}
                            className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200"
                        >
                            {principle}
                        </span>
                    ))}
                </div>
                <p>
                    Personal data shall be collected for specified, explicit and legitimate purposes and shall not be subject to incompatible further processing except where permitted by applicable legislation.
                </p>
            </Section>

            <Section number="6" title="Categories of Personal Data Collected">
                <p>
                    The nature and extent of personal data collected shall depend upon the relevant services requested, the contractual relationship established and the applicable institutional or statutory requirements. Such information may include:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <InfoCard title="6.1 Identity Data">
                        <ul className="list-disc pl-4 space-y-1">
                            <li>Full legal name</li>
                            <li>Date of birth</li>
                            <li>Nationality and citizenship</li>
                            <li>Passport and identification information</li>
                            <li>Immigration and residency status</li>
                            <li>Photographic identification</li>
                        </ul>
                    </InfoCard>
                    <InfoCard title="6.2 Contact Data">
                        <ul className="list-disc pl-4 space-y-1">
                            <li>Residential and correspondence addresses</li>
                            <li>Email addresses</li>
                            <li>Telephone and mobile numbers</li>
                            <li>Emergency contact information</li>
                            <li>Authorised representative details</li>
                        </ul>
                    </InfoCard>
                    <InfoCard title="6.3 Academic and Professional Data">
                        <ul className="list-disc pl-4 space-y-1">
                            <li>Academic qualifications, certificates and transcripts</li>
                            <li>Educational and employment history</li>
                            <li>English language proficiency results</li>
                            <li>Curriculum vitae and personal statements</li>
                            <li>Academic and professional references</li>
                            <li>Course preferences and institutional applications</li>
                        </ul>
                    </InfoCard>
                    <InfoCard title="6.4 Financial and Transactional Data">
                        <ul className="list-disc pl-4 space-y-1">
                            <li>Sponsorship and funding information</li>
                            <li>Financial documentation relevant to applications</li>
                            <li>Payment and transaction records, where applicable</li>
                            <li>Scholarship and financial assistance information</li>
                        </ul>
                    </InfoCard>
                    <InfoCard title="6.5 Application & Immigration-Related Data">
                        <ul className="list-disc pl-4 space-y-1">
                            <li>University and college application records</li>
                            <li>Admission and enrolment documentation</li>
                            <li>Visa-related records where relevant</li>
                            <li>Supporting documentation required by institutions</li>
                        </ul>
                    </InfoCard>
                    <InfoCard title="6.6 Technical and Usage Data">
                        <ul className="list-disc pl-4 space-y-1">
                            <li>Internet Protocol (IP) addresses</li>
                            <li>Browser configuration and device identifiers</li>
                            <li>Website interaction and navigation information</li>
                            <li>Access logs and cookie preferences</li>
                            <li>Communications submitted through electronic platforms</li>
                        </ul>
                    </InfoCard>
                </div>
            </Section>

            <Section number="7" title="Special Category and Criminal Offence Data">
                <p>
                    Where strictly necessary and legally permissible, the Company may process Special Category Data, including information relating to health conditions, disabilities or accessibility requirements.
                </p>
                <p>
                    Such processing shall be undertaken only where an appropriate lawful basis under Article 6, together with a relevant condition under Article 9 of the UK GDPR, has been established. Where applicable, additional safeguards prescribed under the Data Protection Act 2018 shall be implemented.
                </p>
                <p>
                    Criminal conviction and offence data shall not be processed unless the requirements of Article 10 of the UK GDPR and relevant provisions of the Data Protection Act 2018 have been satisfied.
                </p>
            </Section>

            <Section number="8" title="Methods and Sources of Data Collection">
                <p>Personal data may be obtained directly or indirectly through:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm">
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
            </Section>

            <Section number="9" title="Lawful Basis for Processing">
                <p>
                    The Company shall identify an appropriate lawful basis for each relevant processing activity pursuant to Article 6 of the UK GDPR.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <InfoCard title="9.1 Performance of a Contract — Art. 6(1)(b)">
                        Processing necessary for contractual obligations or pre-contractual steps at the request of a Data Subject, including education consultancy, application processing and associated administrative services.
                    </InfoCard>
                    <InfoCard title="9.2 Compliance with Legal Obligations — Art. 6(1)(c)">
                        Processing necessary to discharge statutory, regulatory, taxation, reporting or other legally binding obligations.
                    </InfoCard>
                    <InfoCard title="9.3 Legitimate Interests — Art. 6(1)(f)">
                        Processing necessary for legitimate commercial and operational interests, including administrative efficiency, institutional relationship management, fraud prevention, information security and service improvement.
                    </InfoCard>
                    <InfoCard title="9.4 Consent — Art. 6(1)(a)">
                        Processing based on freely given, specific, informed and unambiguous consent, particularly for optional marketing communications. Consent may be withdrawn at any time.
                    </InfoCard>
                    <div className="md:col-span-2">
                        <InfoCard title="9.5 Vital Interests — Art. 6(1)(d)">
                            In exceptional circumstances, processing may be necessary to protect the life or vital interests of the Data Subject or another natural person.
                        </InfoCard>
                    </div>
                </div>
            </Section>

            <Section number="10" title="Purposes of Data Processing">
                <p>
                    Personal data may be processed for legitimate purposes associated with the Company&apos;s operations, including:
                </p>
                <ul className="list-disc pl-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
                    <li>Providing education consultancy and student recruitment services</li>
                    <li>Assessing academic eligibility and educational requirements</li>
                    <li>Facilitating and administering institutional applications</li>
                    <li>Liaising with universities, colleges and authorised representatives</li>
                    <li>Verifying the authenticity and accuracy of submitted documentation</li>
                    <li>Managing admissions, enrolment and associated correspondence</li>
                    <li>Providing relevant application and pre-arrival assistance</li>
                    <li>Administering contractual relationships and financial transactions</li>
                    <li>Maintaining internal records and operational accountability</li>
                    <li>Preventing fraudulent, unlawful or unauthorised activities</li>
                    <li>Managing complaints, disputes and legal claims</li>
                    <li>Complying with applicable statutory and regulatory requirements</li>
                    <li>Conducting lawful marketing and promotional activities</li>
                </ul>
                <p>
                    Where the provision of personal data constitutes a contractual, statutory or administrative requirement, failure to supply such information may result in the Company&apos;s inability to provide or continue the requested services.
                </p>
            </Section>

            <Section number="11" title="Disclosure and Third-Party Data Sharing">
                <p>
                    The Company may disclose personal data to authorised third parties where such disclosure is necessary, proportionate and supported by an appropriate lawful basis. Such recipients may include:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm">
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
                    Third-party Data Processors shall be subject to appropriate contractual provisions pursuant to Article 28 of the UK GDPR. Where recipients act as independent Data Controllers, their processing activities shall be governed by their respective privacy notices and statutory responsibilities.
                </p>
                <Callout>
                    <strong>No Data Selling:</strong> The Company does not sell personal data to third parties.
                </Callout>
            </Section>

            <Section number="12" title="International Transfers of Personal Data">
                <p>
                    Given the international nature of education consultancy and student recruitment services, personal data may be transferred to, accessed from or processed in jurisdictions outside the United Kingdom. Where such processing constitutes a restricted international transfer, the Company shall comply with Chapter V of the UK GDPR using mechanisms such as:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm">
                    <li>Applicable UK adequacy regulations;</li>
                    <li>The International Data Transfer Agreement (IDTA);</li>
                    <li>The UK Addendum to the European Commission&apos;s Standard Contractual Clauses;</li>
                    <li>Other legally recognised safeguards or statutory exceptions.</li>
                </ul>
                <p>
                    Where required, appropriate transfer risk assessments shall be undertaken to evaluate the level of protection afforded to personal data in the recipient jurisdiction. Information concerning relevant destination countries, transfer mechanisms and applicable safeguards may be requested from the Company.
                </p>
            </Section>

            <Section number="13" title="Confidentiality and Information Security">
                <p>
                    Pursuant to Article 32 of the UK GDPR, the Company shall implement appropriate technical and organisational measures proportionate to the nature, scope, context and risks associated with its processing activities, including:
                </p>
                <ul className="list-disc pl-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
                    <li>Role-based access controls</li>
                    <li>Secure authentication mechanisms</li>
                    <li>Encryption and pseudonymisation</li>
                    <li>Restricted access to confidential documentation</li>
                    <li>Secure electronic and physical data storage</li>
                    <li>Personnel confidentiality obligations</li>
                    <li>Data backup and recovery procedures</li>
                    <li>Periodic assessment of information security risks</li>
                </ul>
                <p>
                    Personal data shall be accessible only to personnel and authorised third parties with a legitimate operational requirement. Notwithstanding the implementation of reasonable security safeguards, the Company cannot guarantee the absolute security of information transmitted through electronic communication networks.
                </p>
            </Section>

            <Section number="14" title="Personal Data Breach Management">
                <p>
                    In the event of a Personal Data Breach, the Company shall assess its nature, severity, scope and potential impact upon the rights and freedoms of affected individuals.
                </p>
                <p>
                    Where notification is required under Article 33 of the UK GDPR, the relevant supervisory authority shall be notified within the prescribed statutory timeframe, normally within <strong>72 hours</strong> of the Company becoming aware of the breach. Where a breach is likely to result in a high risk to affected individuals, the Company shall communicate relevant information to those individuals in accordance with Article 34, subject to applicable statutory exceptions.
                </p>
            </Section>

            <Section number="15" title="Data Retention, Archiving and Disposal">
                <p>
                    Personal data shall not be retained for longer than reasonably necessary to fulfil the purposes for which it was originally collected, unless continued retention is justified by an applicable legal obligation or another lawful purpose. Retention periods shall be determined with reference to:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm">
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
            </Section>

            <Section number="16" title="Direct Marketing and Promotional Communications">
                <p>
                    Subject to the requirements of the UK GDPR and PECR, the Company may communicate information concerning educational opportunities, institutional admissions, scholarships, promotional events, seminars and related services.
                </p>
                <p>
                    Where legally required, prior consent shall be obtained before transmitting unsolicited electronic marketing communications. Where a statutory exception permits marketing without consent, the Company shall ensure that the applicable conditions are satisfied. Data Subjects may withdraw their consent or object to direct marketing at any time. The Company may retain limited suppression records to ensure that marketing preferences and objections continue to be respected.
                </p>
            </Section>

            <Section number="17" title="Cookies and Electronic Tracking Technologies">
                <p>
                    The Company&apos;s website may utilise cookies, local storage, tracking technologies and similar electronic mechanisms for legitimate purposes associated with website operation, security, functionality and performance measurement. Such technologies may be categorised as:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <InfoCard title="Strictly Necessary Cookies">Essential for core website functionality and security.</InfoCard>
                    <InfoCard title="Functional & Preference Cookies">Remember your settings and preferences.</InfoCard>
                    <InfoCard title="Analytical & Performance Cookies">Help us understand how visitors interact with our site.</InfoCard>
                    <InfoCard title="Marketing & Advertising Cookies">Used to deliver relevant promotional information.</InfoCard>
                </div>
                <p>
                    Consent shall be obtained where required under applicable legislation. Further information concerning cookie providers, purposes, retention durations and preference management shall be available through the Company&apos;s separate Cookie Policy.
                </p>
            </Section>

            <Section number="18" title="Automated Decision-Making and Profiling">
                <p>
                    Where automated systems are utilised for administrative processing, application screening or analytical purposes, the Company shall ensure that such processing complies with applicable data protection legislation.
                </p>
                <p>
                    Where the Company undertakes solely automated decision-making producing legal or similarly significant effects, it shall provide the legally required information regarding the decision-making process, its significance and anticipated consequences. Appropriate statutory safeguards shall be implemented, including mechanisms to obtain human intervention, make representations and challenge relevant decisions, where applicable.
                </p>
            </Section>

            <Section number="19" title="Rights of Data Subjects">
                <p>
                    Subject to applicable statutory conditions, restrictions and exemptions, Data Subjects are entitled to exercise the following rights:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <InfoCard title="Right of Access (Art. 15)">Obtain confirmation of processing and access to personal data.</InfoCard>
                    <InfoCard title="Right to Rectification (Art. 16)">Request correction or completion of inaccurate or incomplete information.</InfoCard>
                    <InfoCard title="Right to Erasure (Art. 17)">Request deletion of personal data in prescribed circumstances.</InfoCard>
                    <InfoCard title="Right to Restriction (Art. 18)">Request limitation of processing of your personal data.</InfoCard>
                    <InfoCard title="Right to Data Portability (Art. 20)">Receive eligible personal data in a machine-readable format.</InfoCard>
                    <InfoCard title="Right to Object (Art. 21)">Object to relevant processing activities.</InfoCard>
                    <InfoCard title="Right to Withdraw Consent">Withdraw previously granted consent where processing is consent-based.</InfoCard>
                    <InfoCard title="Automated Decision-Making Rights">Exercise statutory safeguards regarding significant automated decisions.</InfoCard>
                </div>
                <Callout>
                    Data Subjects have an <strong>unconditional right</strong> to object to the processing of their personal data for direct marketing purposes.
                </Callout>
                <p>
                    The Company may request information reasonably necessary to verify the identity and authority of a person submitting a request. Valid requests shall be addressed within the applicable statutory time limits.
                </p>
            </Section>

            <Section number="20" title="Protection of Children and Vulnerable Individuals">
                <p>
                    The Company recognises the enhanced duty of care associated with processing personal data relating to children and vulnerable individuals. Where services are provided to individuals under the age of 18, appropriate safeguards shall be implemented, taking into consideration their age, capacity, privacy expectations and best interests. Parental or legal guardian authorisation shall be obtained where required by applicable legislation or relevant circumstances.
                </p>
            </Section>

            <Section number="21" title="Accuracy and Responsibility for Submitted Information">
                <p>
                    Applicants and clients are encouraged to provide accurate, complete and current information throughout their engagement with the Company. Any material changes to previously submitted information should be communicated promptly. The Company reserves the right to request clarification, verification or additional supporting documentation where reasonably necessary to facilitate legitimate processing activities. Nothing in this provision shall diminish the Company&apos;s statutory obligations concerning data accuracy and rectification.
                </p>
            </Section>

            <Section number="22" title="External Websites and Independent Institutions">
                <p>
                    The Company&apos;s website may contain hyperlinks or references to independent educational institutions, governmental authorities and third-party platforms. The Company does not control the independent processing activities or privacy practices of such organisations. Data Subjects are encouraged to review the applicable privacy policies and contractual terms of any external organisation before disclosing personal information.
                </p>
            </Section>

            <Section number="23" title="Regulatory Complaints and Dispute Resolution">
                <p>
                    Data Subjects who consider that their personal data has been processed unlawfully, unfairly or inconsistently with this Policy may submit a formal data protection complaint directly to the Company. The Company shall acknowledge receipt of such complaints within <strong>30 days</strong>, undertake appropriate investigation without undue delay, provide relevant progress updates and communicate the outcome.
                </p>
                <Callout>
                    <p className="font-semibold">Information Commissioner&apos;s Office (ICO)</p>
                    <p className="mt-1">
                        You also retain the statutory right to lodge a complaint with the ICO:{' '}
                        <a
                            href="https://ico.org.uk"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline font-medium hover:text-slate-900 dark:hover:text-white"
                        >
                            https://ico.org.uk
                        </a>
                    </p>
                </Callout>
            </Section>

            <Section number="24" title="Amendments and Policy Review">
                <p>
                    The Company reserves the right to amend, revise or update this Policy periodically to reflect legislative developments, regulatory requirements, technological advancements or material changes to its business operations. Where amendments materially affect the processing of personal data, appropriate notification shall be provided in accordance with applicable transparency obligations. The most recent version of this Policy shall remain available through the Company&apos;s official website.
                </p>
            </Section>

            <Section number="25" title="Governing Law">
                <p>
                    This Policy shall be interpreted in accordance with applicable data protection legislation in the United Kingdom and, where relevant, the substantive laws of England and Wales. Nothing contained within this Policy shall exclude, restrict or prejudice any mandatory statutory rights, regulatory remedies or legal protections available to Data Subjects.
                </p>
            </Section>

            <Section number="26" title="Contact Information">
                <p>
                    All enquiries, data protection requests, privacy-related concerns and formal complaints may be directed to:
                </p>
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-5 sm:p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <address className="not-italic space-y-1 text-sm text-slate-700 dark:text-slate-300">
                            <p className="text-base font-bold text-slate-900 dark:text-white">
                                RMS Global Education
                            </p>
                            <p>106, First Floor, City Gate House</p>
                            <p>246–250 Romford Road</p>
                            <p>London, E7 9HZ</p>
                            <p>United Kingdom</p>
                        </address>
                        <div className="space-y-2 text-sm">
                            <p>
                                <span className="font-semibold text-slate-900 dark:text-white">Email: </span>
                                <a
                                    href="mailto:info@rmsglobalrecruitment.co.uk"
                                    className="underline hover:text-slate-900 dark:hover:text-white break-all"
                                >
                                    info@rmsglobalrecruitment.co.uk
                                </a>
                            </p>
                            <p>
                                <span className="font-semibold text-slate-900 dark:text-white">Telephone: </span>
                                <a
                                    href="tel:+447424771547"
                                    className="underline hover:text-slate-900 dark:hover:text-white"
                                >
                                    +44 7424 771547
                                </a>
                            </p>
                            <p>
                                <span className="font-semibold text-slate-900 dark:text-white">Website: </span>
                                <a
                                    href="https://www.rmsglobaleducation.co.uk"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline hover:text-slate-900 dark:hover:text-white break-all"
                                >
                                    www.rmsglobaleducation.co.uk
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
                <p className="text-sm">
                    The Company remains committed to maintaining the highest appropriate standards of confidentiality, professional integrity, transparency and responsible data governance throughout its education consultancy operations.
                </p>
            </Section>
        </LegalPage>
    );
}