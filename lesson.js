
const lessons = [
    // ==========================================
    // MODULE 1: INTRODUCTION TO CYBERSECURITY
    // ==========================================

    {
        module: 1,
        number: 1,
        title: "What is Cybersecurity?",
        description: "Understand the meaning, purpose and importance of cybersecurity.",
        objectives: [
            "Define cybersecurity.",
            "Identify important digital assets.",
            "Understand why cybersecurity matters.",
            "Recognise the role of security professionals."
        ],
        content: `
            <h2>1. Understanding cybersecurity</h2>
            <p>Cybersecurity is the practice of protecting computers, networks, applications and information from unauthorised access, damage, disruption or theft.</p>

            <p>As people increasingly use digital services for communication, education, banking and business, protecting information has become essential.</p>

            <h2>2. What are we protecting?</h2>
            <ul>
                <li><strong>Personal information:</strong> Names, addresses and private records.</li>
                <li><strong>Financial information:</strong> Banking and payment records.</li>
                <li><strong>Computer systems:</strong> Devices, servers and networks.</li>
                <li><strong>Business information:</strong> Customer records and company documents.</li>
            </ul>

            <h2>3. Why is cybersecurity important?</h2>
            <p>Weak security can lead to data exposure, financial losses, service interruptions and damage to an organisation's reputation.</p>

            <div class="lesson-example">
                <strong>Practical example</strong>
                <p>A university stores student examination results in an online system. Access controls and backups help protect those records from unauthorised changes and accidental loss.</p>
            </div>

            <h2>4. Who works in cybersecurity?</h2>
            <ul>
                <li><strong>Security analyst:</strong> Monitors systems and investigates alerts.</li>
                <li><strong>Security engineer:</strong> Builds and maintains security controls.</li>
                <li><strong>Penetration tester:</strong> Assesses systems with explicit permission.</li>
                <li><strong>Incident responder:</strong> Helps organisations handle security incidents.</li>
            </ul>

            <h2>Lesson summary</h2>
            <p>Cybersecurity protects digital systems and information. It involves people, processes and technology working together.</p>
        `,
        question: "What is the main purpose of cybersecurity?",
        options: [
            "To make computers run faster",
            "To protect systems and information",
            "To create social media accounts",
            "To replace computer hardware"
        ],
        answer: 1,
        explanation: "Cybersecurity protects systems, networks, applications and information from digital threats."
    },

    {
        module: 1,
        number: 2,
        title: "The CIA Triad",
        description: "Learn the three fundamental goals of information security.",
        objectives: [
            "Explain confidentiality.",
            "Explain integrity.",
            "Explain availability.",
            "Apply the CIA triad to everyday situations."
        ],
        content: `
            <h2>1. What is the CIA triad?</h2>
            <p>The CIA triad is a foundational information security model. It describes three important goals: Confidentiality, Integrity and Availability.</p>

            <h2>2. Confidentiality</h2>
            <p>Confidentiality means ensuring that information is only accessible to people who are authorised to see it.</p>
            <p>Common controls include passwords, access permissions and encryption.</p>

            <div class="lesson-example">
                <strong>Example</strong>
                <p>A student's academic records should only be visible to authorised students and university staff.</p>
            </div>

            <h2>3. Integrity</h2>
            <p>Integrity means protecting information from unauthorised or accidental modification.</p>
            <p>Controls include file permissions, digital signatures, hashes and audit logs.</p>

            <div class="lesson-example">
                <strong>Example</strong>
                <p>Examination marks should not be changed by someone without the required authority.</p>
            </div>

            <h2>4. Availability</h2>
            <p>Availability means ensuring that authorised users can access systems and information when they need them.</p>
            <p>Backups, maintenance, redundancy and recovery planning help support availability.</p>

            <div class="lesson-example">
                <strong>Example</strong>
                <p>A university learning portal should remain accessible to students during important examination periods.</p>
            </div>

            <h2>Lesson summary</h2>
            <ul>
                <li>Confidentiality: Keep information private.</li>
                <li>Integrity: Keep information accurate.</li>
                <li>Availability: Keep services accessible.</li>
            </ul>
        `,
        question: "Which CIA principle ensures information is not changed without permission?",
        options: [
            "Availability",
            "Confidentiality",
            "Integrity",
            "Authentication"
        ],
        answer: 2,
        explanation: "Integrity protects information against unauthorised or accidental changes."
    },

    {
        module: 1,
        number: 3,
        title: "Threats, Vulnerabilities and Risks",
        description: "Understand the language used to describe cybersecurity problems.",
        objectives: [
            "Define a cybersecurity threat.",
            "Explain a vulnerability.",
            "Understand cybersecurity risk.",
            "Distinguish between the three concepts."
        ],
        content: `
            <h2>1. What is a threat?</h2>
            <p>A threat is a potential cause of harm to a system, organisation or information.</p>
            <p>Examples include malware, phishing, accidental deletion and equipment failure.</p>

            <h2>2. What is a vulnerability?</h2>
            <p>A vulnerability is a weakness that could be exploited or could contribute to a security problem.</p>
            <ul>
                <li>Outdated software.</li>
                <li>Weak access controls.</li>
                <li>Unnecessary exposed services.</li>
                <li>Incorrect security configurations.</li>
            </ul>

            <h2>3. What is risk?</h2>
            <p>Risk describes the possibility and potential impact of a threat exploiting a vulnerability.</p>
            <p>Security teams assess risks to decide which problems need attention first.</p>

            <div class="lesson-example">
                <strong>Practical example</strong>
                <p>An organisation uses outdated software. The outdated software is a vulnerability. A threat could exploit that weakness, potentially causing a data breach. The resulting possibility and impact form part of the organisation's risk.</p>
            </div>

            <h2>4. How can risk be reduced?</h2>
            <ul>
                <li>Install security updates.</li>
                <li>Use strong authentication.</li>
                <li>Restrict unnecessary access.</li>
                <li>Maintain reliable backups.</li>
                <li>Monitor systems and investigate unusual activity.</li>
            </ul>

            <h2>Lesson summary</h2>
            <p>A threat can cause harm, a vulnerability is a weakness, and risk considers the likelihood and impact of a problem.</p>
        `,
        question: "An outdated application contains a known security weakness. What is this weakness called?",
        options: [
            "A vulnerability",
            "Availability",
            "A backup",
            "Confidentiality"
        ],
        answer: 0,
        explanation: "A vulnerability is a weakness that could contribute to a security incident."
    },

    {
        module: 1,
        number: 4,
        title: "Security Principles and Ethics",
        description: "Learn responsible security practices and professional conduct.",
        objectives: [
            "Understand least privilege.",
            "Explain defence in depth.",
            "Understand responsible security testing.",
            "Recognise the importance of permission."
        ],
        content: `
            <h2>1. Least privilege</h2>
            <p>The principle of least privilege means giving users and applications only the access they need to perform their responsibilities.</p>

            <div class="lesson-example">
                <strong>Example</strong>
                <p>A university student may view their own academic results but should not have permission to edit the university's records.</p>
            </div>

            <h2>2. Defence in depth</h2>
            <p>Defence in depth uses multiple security controls rather than relying on a single protection mechanism.</p>
            <ul>
                <li>Firewalls.</li>
                <li>Multi-factor authentication.</li>
                <li>Encryption.</li>
                <li>Backups.</li>
                <li>Security monitoring.</li>
            </ul>

            <h2>3. Ethical security testing</h2>
            <p>Security testing must have clear authorisation. The owner of a system should approve the testing activities and define the permitted scope.</p>

            <h2>4. Professional responsibility</h2>
            <ul>
                <li>Respect privacy and confidential information.</li>
                <li>Follow applicable laws and organisational rules.</li>
                <li>Report security problems responsibly.</li>
                <li>Do not access systems without permission.</li>
                <li>Keep accurate records of authorised work.</li>
            </ul>

            <div class="lesson-example">
                <strong>Professional example</strong>
                <p>A company hires a security professional to assess its website. The professional agrees on the systems, permitted tests and reporting process before beginning.</p>
            </div>

            <h2>Lesson summary</h2>
            <p>Good cybersecurity requires technical knowledge, responsible behaviour and respect for authorisation.</p>
        `,
        question: "What must a security tester obtain before testing someone else's system?",
        options: [
            "A faster computer",
            "Permission from the system owner",
            "A public IP address",
            "A new operating system"
        ],
        answer: 1,
        explanation: "Security testing requires explicit authorisation and an agreed scope."
    },

    // ==========================================
    // MODULE 2: COMPUTER AND NETWORKING FUNDAMENTALS
    // ==========================================

    {
        module: 2,
        number: 1,
        title: "Computer Systems and Hardware",
        description: "Understand the main components of a computer and how they work together.",
        objectives: [
            "Define a computer system.",
            "Identify important hardware components.",
            "Explain the difference between hardware and software.",
            "Understand the role of an operating system."
        ],
        content: `
            <h2>1. What is a computer system?</h2>
            <p>A computer system is a combination of hardware and software that accepts input, processes data, stores information and produces output.</p>

            <h2>2. Main hardware components</h2>
            <ul>
                <li><strong>CPU:</strong> Executes instructions and processes data.</li>
                <li><strong>RAM:</strong> Temporarily stores information currently being used by programs.</li>
                <li><strong>Storage:</strong> Keeps files and applications even when power is off.</li>
                <li><strong>Motherboard:</strong> Connects the major computer components.</li>
                <li><strong>GPU:</strong> Processes graphics and other parallel workloads.</li>
                <li><strong>Network adapter:</strong> Allows a device to communicate over a network.</li>
            </ul>

            <h2>3. Hardware and software</h2>
            <p><strong>Hardware</strong> refers to the physical parts of a computer, such as the keyboard, processor and storage drive.</p>
            <p><strong>Software</strong> refers to programs and instructions that tell hardware what to do.</p>

            <div class="lesson-example">
                <strong>Practical example</strong>
                <p>When you open a web browser, the CPU executes its instructions, RAM holds information currently in use, and storage keeps the browser installed.</p>
            </div>

            <h2>4. What is an operating system?</h2>
            <p>An operating system manages computer hardware and provides an environment for applications to run.</p>
            <p>Examples include Windows, Linux, macOS and Android.</p>

            <h2>5. Why this matters in cybersecurity</h2>
            <p>Security professionals need to understand computer components to protect devices, investigate problems and recognise unusual system behaviour.</p>

            <h2>Lesson summary</h2>
            <p>A computer system combines hardware and software. The CPU, RAM, storage and operating system all perform important roles.</p>
        `,
        question: "Which component temporarily stores data currently being used by programs?",
        options: [
            "RAM",
            "Keyboard",
            "Monitor",
            "Printer"
        ],
        answer: 0,
        explanation: "RAM temporarily holds data and instructions that programs are actively using."
    },

    {
        module: 2,
        number: 2,
        title: "IP Addresses and MAC Addresses",
        description: "Learn how devices are identified and communicate on networks.",
        objectives: [
            "Explain what an IP address is.",
            "Understand IPv4 and IPv6.",
            "Explain the purpose of a MAC address.",
            "Distinguish between IP and MAC addresses."
        ],
        content: `
            <h2>1. What is an IP address?</h2>
            <p>An Internet Protocol address is a logical address used to identify an interface on an IP network.</p>

            <h2>2. IPv4 addresses</h2>
            <p>IPv4 uses 32-bit addresses, usually written as four decimal numbers separated by dots.</p>
            <div class="lesson-example">
                <strong>Example</strong>
                <p><code>192.168.1.10</code> is an example of an IPv4 address.</p>
            </div>

            <h2>3. IPv6 addresses</h2>
            <p>IPv6 uses 128-bit addresses. It provides a much larger address space than IPv4.</p>
            <div class="lesson-example">
                <strong>Example</strong>
                <p><code>2001:db8::1</code> is an example of an IPv6 address used for documentation.</p>
            </div>

            <h2>4. Public and private IP addresses</h2>
            <p>A public IP address is used for communication across the public internet. Private IP addresses are used within private networks and are not directly routed across the public internet.</p>

            <h2>5. What is a MAC address?</h2>
            <p>A Media Access Control address is a link-layer identifier associated with a network interface.</p>
            <p>It is commonly represented as groups of hexadecimal characters.</p>

            <h2>6. IP address versus MAC address</h2>
            <ul>
                <li><strong>IP address:</strong> Used for logical addressing and routing between networks.</li>
                <li><strong>MAC address:</strong> Used for communication on a local network link.</li>
            </ul>

            <h2>Lesson summary</h2>
            <p>IP addresses support communication between networks, while MAC addresses help identify interfaces on local network links.</p>
        `,
        question: "Which address is mainly used for logical addressing and routing between networks?",
        options: [
            "MAC address",
            "IP address",
            "Email address",
            "Website title"
        ],
        answer: 1,
        explanation: "IP addresses are used for logical addressing and routing across networks."
    },

    {
        module: 2,
        number: 3,
        title: "DNS, HTTP and HTTPS",
        description: "Understand how browsers find websites and exchange web information.",
        objectives: [
            "Explain the purpose of DNS.",
            "Understand how domain names relate to IP addresses.",
            "Describe HTTP.",
            "Explain the security benefits of HTTPS."
        ],
        content: `
            <h2>1. What is DNS?</h2>
            <p>The Domain Name System translates domain names into information such as IP addresses, helping devices locate internet services.</p>

            <div class="lesson-example">
                <strong>Example</strong>
                <p>When you enter a website domain into a browser, DNS helps the device find the address associated with that domain.</p>
            </div>

            <h2>2. Why do we need DNS?</h2>
            <p>People find names easier to remember than numerical IP addresses. DNS provides a system for using domain names to locate services.</p>

            <h2>3. What is HTTP?</h2>
            <p>Hypertext Transfer Protocol is an application-layer protocol used for communication between web clients and servers.</p>
            <p>A browser can use HTTP to request a webpage, and a server can return a response.</p>

            <h2>4. What is HTTPS?</h2>
            <p>HTTPS is HTTP protected by Transport Layer Security (TLS). TLS helps protect information exchanged between a browser and a server.</p>

            <ul>
                <li><strong>Confidentiality:</strong> Helps prevent others from reading protected traffic.</li>
                <li><strong>Integrity:</strong> Helps detect unauthorised changes to traffic.</li>
                <li><strong>Authentication:</strong> Helps verify the server's identity through certificates.</li>
            </ul>

            <div class="lesson-example">
                <strong>Practical example</strong>
                <p>When signing in to a legitimate website, HTTPS helps protect the information exchanged between your browser and that website.</p>
            </div>

            <h2>5. A useful security reminder</h2>
            <p>HTTPS protects the connection, but it does not automatically prove that a website is trustworthy. Always check the domain and be cautious with unexpected links.</p>

            <h2>Lesson summary</h2>
            <p>DNS helps locate services, HTTP enables web communication, and HTTPS adds TLS protection to that communication.</p>
        `,
        question: "What is the main security advantage of HTTPS over ordinary HTTP?",
        options: [
            "It makes every website trustworthy",
            "It adds TLS protection to web communication",
            "It removes the need for passwords",
            "It makes internet access free"
        ],
        answer: 1,
        explanation: "HTTPS uses TLS to help protect communication between a browser and a server."
    },

    {
        module: 2,
        number: 4,
        title: "TCP and UDP Protocols",
        description: "Understand two important transport-layer protocols.",
        objectives: [
            "Explain what a network protocol is.",
            "Describe TCP communication.",
            "Describe UDP communication.",
            "Compare common uses of TCP and UDP."
        ],
        content: `
            <h2>1. What is a network protocol?</h2>
            <p>A network protocol is a set of rules that devices follow when communicating. Protocols help systems exchange information in an organised way.</p>

            <h2>2. What is TCP?</h2>
            <p>Transmission Control Protocol is a connection-oriented transport protocol. It provides reliable, ordered delivery of data between applications.</p>
            <ul>
                <li>Establishes a connection before normal data transfer.</li>
                <li>Uses acknowledgements.</li>
                <li>Can retransmit missing data.</li>
                <li>Delivers data in order to the receiving application.</li>
            </ul>

            <h2>3. What is UDP?</h2>
            <p>User Datagram Protocol is a connectionless transport protocol. It sends datagrams without guaranteeing delivery or order.</p>
            <ul>
                <li>Has a smaller protocol overhead.</li>
                <li>Does not provide built-in delivery guarantees.</li>
                <li>Can be useful when low delay is important.</li>
            </ul>

            <h2>4. Comparing TCP and UDP</h2>
            <ul>
                <li><strong>TCP:</strong> Reliability and ordered delivery.</li>
                <li><strong>UDP:</strong> Simpler communication with less overhead.</li>
            </ul>

            <div class="lesson-example">
                <strong>Practical examples</strong>
                <p>Web applications and file transfers commonly use TCP-based communication. Real-time voice and video applications may use UDP where timely delivery is important.</p>
            </div>

            <h2>5. Why cybersecurity learners should understand them</h2>
            <p>Understanding transport protocols helps security professionals interpret network traffic, troubleshoot connectivity and investigate network activity.</p>

            <h2>Lesson summary</h2>
            <p>TCP prioritises reliable, ordered delivery. UDP provides simpler datagram communication without built-in delivery guarantees.</p>
        `,
        question: "Which protocol provides reliable, ordered delivery of data?",
        options: [
            "UDP",
            "TCP",
            "DNS",
            "ARP"
        ],
        answer: 1,
        explanation: "TCP provides reliable and ordered delivery through acknowledgements and retransmission."
    },

    // ==========================================
    // MODULE 3: LINUX FUNDAMENTALS
    // ==========================================

    {
        module: 3,
        number: 1,
        title: "Introduction to Linux",
        description: "Understand Linux, its architecture and its importance in cybersecurity.",
        objectives: [
            "Explain what Linux is.",
            "Understand the Linux kernel.",
            "Identify common Linux distributions.",
            "Recognise how Linux is used in technology."
        ],
        content: `
            <h2>1. What is Linux?</h2>
            <p>Linux is an open-source operating system family built around the Linux kernel. It is widely used in servers, personal computers, cloud infrastructure and embedded devices.</p>

            <h2>2. Understanding the kernel</h2>
            <p>The kernel is the core of an operating system. It manages hardware resources such as memory, processors and devices, and provides services that applications use.</p>

            <h2>3. Linux distributions</h2>
            <p>A distribution combines the Linux kernel with software, tools and a package management system.</p>
            <ul>
                <li><strong>Ubuntu:</strong> Popular for desktops, servers and learning.</li>
                <li><strong>Debian:</strong> Known for stability and a large software repository.</li>
                <li><strong>Fedora:</strong> Provides modern open-source technologies.</li>
                <li><strong>Kali Linux:</strong> A specialised distribution for authorised security testing and education.</li>
            </ul>

            <div class="lesson-example">
                <strong>Practical example</strong>
                <p>A system administrator might use Ubuntu Server to host a website, while a cybersecurity student uses a Linux virtual machine to practise basic terminal skills.</p>
            </div>

            <h2>4. Why cybersecurity learners study Linux</h2>
            <ul>
                <li>Many servers use Linux.</li>
                <li>Security tools are commonly available for Linux.</li>
                <li>The terminal helps automate routine tasks.</li>
                <li>System logs and permissions are important for investigations.</li>
            </ul>

            <h2>Lesson summary</h2>
            <p>Linux is an important operating system family. Understanding its kernel, distributions and basic administration is useful in many cybersecurity roles.</p>
        `,
        question: "What is the kernel responsible for?",
        options: [
            "Designing websites",
            "Managing hardware and core system resources",
            "Creating user passwords automatically",
            "Replacing the computer screen"
        ],
        answer: 1,
        explanation: "The kernel manages hardware resources and provides core operating-system services."
    },

    {
        module: 3,
        number: 2,
        title: "The Linux Terminal and Basic Commands",
        description: "Learn how to navigate Linux using the command line.",
        objectives: [
            "Explain what a terminal is.",
            "Use pwd, ls and cd.",
            "Understand basic file and directory commands.",
            "Read simple command output."
        ],
        content: `
            <h2>1. What is a terminal?</h2>
            <p>A terminal provides a text-based interface for interacting with an operating system. You enter commands and the system returns output.</p>

            <h2>2. Essential navigation commands</h2>
            <ul>
                <li><code>pwd</code> — displays your current directory.</li>
                <li><code>ls</code> — lists files and folders.</li>
                <li><code>cd Documents</code> — enters the Documents folder.</li>
                <li><code>cd ..</code> — moves to the parent directory.</li>
                <li><code>whoami</code> — displays your current username.</li>
            </ul>

            <h2>3. Working with practice files</h2>
            <ul>
                <li><code>mkdir practice</code> — creates a directory.</li>
                <li><code>touch notes.txt</code> — creates an empty file.</li>
                <li><code>cat notes.txt</code> — displays a short text file.</li>
                <li><code>head notes.txt</code> — displays its first lines.</li>
                <li><code>less notes.txt</code> — opens a scrollable file viewer.</li>
            </ul>

            <div class="lesson-example">
                <strong>Practice example</strong>
                <p>In your own practice directory, use pwd to confirm your location, mkdir to create a folder, cd to enter it and touch to create a notes file.</p>
            </div>

            <h2>4. Understanding command structure</h2>
            <p>Many commands accept options and arguments. For example, <code>ls -a</code> also displays hidden directory entries.</p>

            <h2>Lesson summary</h2>
            <p>The terminal lets you interact with Linux using commands. Start by learning navigation and basic file operations.</p>
        `,
        question: "Which command displays your current directory?",
        options: [
            "ls",
            "pwd",
            "whoami",
            "touch"
        ],
        answer: 1,
        explanation: "pwd means print working directory and displays your current location."
    },

    {
        module: 3,
        number: 3,
        title: "Linux Files, Directories and Permissions",
        description: "Understand the Linux filesystem and how access permissions work.",
        objectives: [
            "Understand files and directories.",
            "Identify the owner, group and other permission categories.",
            "Explain read, write and execute permissions.",
            "Understand why least privilege matters."
        ],
        content: `
            <h2>1. The Linux filesystem</h2>
            <p>Linux organises files in a directory tree that begins at the root directory, represented by <code>/</code>.</p>
            <ul>
                <li><code>/home</code> — user home directories.</li>
                <li><code>/etc</code> — system configuration files.</li>
                <li><code>/var</code> — variable data such as logs.</li>
                <li><code>/tmp</code> — temporary files.</li>
                <li><code>/usr</code> — many applications and shared resources.</li>
            </ul>

            <h2>2. Permission categories</h2>
            <p>Linux permissions are commonly considered for three categories: the file owner, the group and other users.</p>

            <h2>3. The three basic permissions</h2>
            <ul>
                <li><strong>Read (r):</strong> Permission to read a file.</li>
                <li><strong>Write (w):</strong> Permission to modify a file.</li>
                <li><strong>Execute (x):</strong> Permission to execute a file or access a directory.</li>
            </ul>

            <h2>4. Understanding numeric permissions</h2>
            <p>Linux commonly represents read as 4, write as 2 and execute as 1.</p>
            <ul>
                <li><code>7</code> means read, write and execute.</li>
                <li><code>6</code> means read and write.</li>
                <li><code>5</code> means read and execute.</li>
                <li><code>4</code> means read only.</li>
            </ul>

            <div class="lesson-example">
                <strong>Practical example</strong>
                <p>A private practice file containing personal notes can be assigned owner-only read and write permissions with <code>chmod 600 notes.txt</code>.</p>
            </div>

            <h2>5. Least privilege</h2>
            <p>Give users and applications only the permissions they need. Unnecessary permissions can increase security risk.</p>

            <h2>Lesson summary</h2>
            <p>Linux permissions control who can read, change or execute files. Correct permissions help protect information.</p>
        `,
        question: "What does the permission value 6 represent?",
        options: [
            "Read and write",
            "Read and execute",
            "Write and execute",
            "Read only"
        ],
        answer: 0,
        explanation: "The value 6 combines read (4) and write (2), without execute permission."
    },

    {
        module: 3,
        number: 4,
        title: "Linux Processes and Services",
        description: "Learn how Linux runs applications and background services.",
        objectives: [
            "Define a process.",
            "Understand process IDs.",
            "Recognise common process-monitoring commands.",
            "Explain the purpose of system services."
        ],
        content: `
            <h2>1. What is a process?</h2>
            <p>A process is a running instance of a program. Each process normally has a process identifier, known as a PID.</p>

            <h2>2. Viewing processes</h2>
            <ul>
                <li><code>ps</code> — displays process information.</li>
                <li><code>ps aux</code> — displays a broader process list.</li>
                <li><code>top</code> — provides a live process monitor.</li>
            </ul>

            <h2>3. What are services?</h2>
            <p>A service is a program that operates in the background to provide a function, such as networking, logging or a web server.</p>

            <h2>4. Understanding systemctl</h2>
            <p>On Linux systems using systemd, systemctl is used to inspect and manage services.</p>
            <ul>
                <li><code>systemctl status</code> — shows general service-manager status.</li>
                <li><code>systemctl status ssh</code> — checks the SSH service status on systems where it is named ssh.</li>
            </ul>

            <div class="lesson-example">
                <strong>Practical example</strong>
                <p>A system administrator notices that a server is responding slowly. They inspect running processes and resource usage to identify which application is consuming significant CPU or memory.</p>
            </div>

            <h2>5. Why process monitoring matters</h2>
            <p>Monitoring helps administrators identify performance problems and investigate unexpected activity. Only authorised administrators should change system services.</p>

            <h2>Lesson summary</h2>
            <p>Processes are running programs, while services provide background functions. Monitoring them is an important part of Linux administration and security.</p>
        `,
        question: "What does PID stand for?",
        options: [
            "Program Internet Directory",
            "Process Identifier",
            "Private Information Data",
            "Process Installation Device"
        ],
        answer: 1,
        explanation: "A PID is the identifier assigned to a process by the operating system."
    }
];


// ==========================================
// LESSON ENGINE
// ==========================================

// Read the module and lesson from the URL.
const params = new URLSearchParams(window.location.search);

const moduleNumber = Number(params.get("module") || 1);
const lessonNumber = Number(params.get("lesson") || 1);

// Get lessons belonging to the selected module.
const moduleLessons = lessons.filter(
    lesson => lesson.module === moduleNumber
);

// Find the current lesson.
const currentIndex = moduleLessons.findIndex(
    lesson => lesson.number === lessonNumber
);

const currentLesson = moduleLessons[currentIndex];

// Module titles.
const moduleTitles = {
    1: "Introduction to Cybersecurity",
    2: "Computer and Networking Fundamentals",
    3: "Linux Fundamentals"
};

// Get an HTML element by its ID.
const el = id => document.getElementById(id);

// Each module has its own progress record.
const progressKey = `masterclass-module-${moduleNumber}-progress`;

// Load saved progress safely.
function loadProgress() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(progressKey) || "[]"
        );

        if (!Array.isArray(saved)) {
            return new Set();
        }

        return new Set(
            saved.filter(number =>
                Number.isInteger(number) &&
                moduleLessons.some(lesson => lesson.number === number)
            )
        );
    } catch (error) {
        return new Set();
    }
}

const completed = loadProgress();


// ==========================================
// PROGRESS TRACKING
// ==========================================

function saveProgress() {
    localStorage.setItem(
        progressKey,
        JSON.stringify([...completed])
    );
}

function updateProgress() {
    if (!el("lessonProgress") || !el("progressText")) {
        return;
    }

    el("lessonProgress").max = moduleLessons.length;
    el("lessonProgress").value = completed.size;

    el("progressText").textContent =
        `${completed.size} of ${moduleLessons.length} lessons completed`;
}


// ==========================================
// LESSON SIDEBAR NAVIGATION
// ==========================================

function buildNavigation() {
    if (!el("lessonNavigation")) {
        return;
    }

    el("lessonNavigation").replaceChildren();

    moduleLessons.forEach(lesson => {
        const link = document.createElement("a");

        link.href =
            `lesson.html?module=${moduleNumber}&lesson=${lesson.number}`;

        link.className = "lesson-nav-link";

        if (lesson.number === lessonNumber) {
            link.classList.add("active");
        }

        if (completed.has(lesson.number)) {
            link.classList.add("completed");
        }

        link.textContent =
            `${String(lesson.number).padStart(2, "0")}  ${lesson.title}`;

        el("lessonNavigation").appendChild(link);
    });
}


// ==========================================
// UNAVAILABLE LESSON
// ==========================================

function showUnavailable() {
    document.title = "Lesson unavailable | MASTERCLASS";

    if (el("lessonTitle")) {
        el("lessonTitle").textContent = "Lesson not available yet";
    }

    if (el("lessonDescription")) {
        el("lessonDescription").textContent =
            "This lesson is not part of the current module.";
    }

    if (el("lessonBody")) {
        el("lessonBody").textContent =
            "Please return to the course curriculum.";
    }

    if (el("lessonObjectives")) {
        el("lessonObjectives").replaceChildren();
    }

    if (el("exerciseQuestion")) {
        el("exerciseQuestion").textContent = "";
    }

    if (el("exerciseOptions")) {
        el("exerciseOptions").replaceChildren();
    }

    ["checkAnswer", "previousLesson", "nextLesson"].forEach(id => {
        if (el(id)) {
            el(id).hidden = true;
        }
    });
}


// ==========================================
// LOAD CURRENT LESSON
// ==========================================

function loadLesson() {
    // Check that the requested module and lesson exist.
    if (!currentLesson) {
        showUnavailable();
        return;
    }

    document.title = `${currentLesson.title} | MASTERCLASS`;

    // Update the module heading.
    const moduleHeading = document.querySelector(".lesson-sidebar h2");

    if (moduleHeading) {
        moduleHeading.textContent =
            moduleTitles[moduleNumber] || "Cybersecurity Academy";
    }

    // Update the lesson heading.
    if (el("lessonNumber")) {
        el("lessonNumber").textContent =
            `MODULE ${String(moduleNumber).padStart(2, "0")} · LESSON ${String(lessonNumber).padStart(2, "0")}`;
    }

    if (el("lessonTitle")) {
        el("lessonTitle").textContent = currentLesson.title;
    }

    if (el("lessonDescription")) {
        el("lessonDescription").textContent = currentLesson.description;
    }

    if (el("lessonLevel")) {
        el("lessonLevel").textContent =
            currentLesson.level || "BEGINNER";
    }

    // Display learning objectives.
    if (el("lessonObjectives")) {
        el("lessonObjectives").replaceChildren();

        currentLesson.objectives.forEach(objective => {
            const item = document.createElement("li");

            item.textContent = objective;

            el("lessonObjectives").appendChild(item);
        });
    }

    // Display lesson content.
    if (el("lessonBody")) {
        el("lessonBody").innerHTML = currentLesson.content;
    }

    // Display the knowledge-check question.
    if (el("exerciseQuestion")) {
        el("exerciseQuestion").textContent = currentLesson.question;
    }

    if (el("exerciseFeedback")) {
        el("exerciseFeedback").textContent = "";
        el("exerciseFeedback").className = "";
    }

    // Create answer options.
    const optionsContainer = el("exerciseOptions");

    if (optionsContainer) {
        optionsContainer.replaceChildren();

        currentLesson.options.forEach((option, index) => {
            const label = document.createElement("label");

            label.className = "lesson-option";

            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = "lesson-answer";
            radio.value = index;

            label.append(
                radio,
                document.createTextNode(option)
            );

            optionsContainer.appendChild(label);
        });
    }

    // ======================================
    // CHECK ANSWER
    // ======================================

    if (el("checkAnswer")) {
        el("checkAnswer").hidden = false;

        el("checkAnswer").onclick = () => {
            const selected = document.querySelector(
                'input[name="lesson-answer"]:checked'
            );

            const feedback = el("exerciseFeedback");

            if (!selected) {
                feedback.textContent =
                    "Please select an answer first.";

                feedback.className = "feedback incorrect";
                return;
            }

            if (Number(selected.value) === currentLesson.answer) {
                completed.add(lessonNumber);

                saveProgress();

                feedback.textContent =
                    "Correct! " + currentLesson.explanation;

                feedback.className = "feedback correct";

                updateProgress();
                buildNavigation();
            } else {
                feedback.textContent =
                    "Not quite. Review the lesson and try again.";

                feedback.className = "feedback incorrect";
            }
        };
    }

    // ======================================
    // PREVIOUS AND NEXT LESSONS
    // ======================================

    const previousButton = el("previousLesson");
    const nextButton = el("nextLesson");

    if (previousButton) {
        previousButton.hidden = false;
        previousButton.disabled = currentIndex === 0;

        previousButton.onclick = () => {
            if (currentIndex > 0) {
                const previousLesson = moduleLessons[currentIndex - 1];

                window.location.href =
                    `lesson.html?module=${moduleNumber}&lesson=${previousLesson.number}`;
            }
        };
    }

    if (nextButton) {
        nextButton.hidden = false;
        nextButton.disabled =
            currentIndex === moduleLessons.length - 1;

        nextButton.onclick = () => {
            if (currentIndex < moduleLessons.length - 1) {
                const nextLesson = moduleLessons[currentIndex + 1];

                window.location.href =
                    `lesson.html?module=${moduleNumber}&lesson=${nextLesson.number}`;
            }
        };
    }

    // Refresh the sidebar and progress.
    buildNavigation();
    updateProgress();
}


// ==========================================
// START THE LESSON SYSTEM
// ==========================================

loadLesson();
