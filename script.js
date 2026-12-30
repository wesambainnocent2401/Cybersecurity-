// Lesson: [title, explanation, question, options, correct index]
const data = {
 Linux: {
  Beginner: [
   ["Finding your way","pwd shows your folder, ls lists files and cd moves between folders.","Which command lists files?",["pwd","ls","cd"],1],
   ["Reading files","cat prints a file. less lets you scroll through a long one.","Which prints notes.txt?",["cat notes.txt","cd notes.txt","pwd notes.txt"],0]],
  Intermediate: [
   ["Permissions","r, w and x mean read, write and execute. chmod 600 lets only the owner read and write.","Which keeps a key file private?",["chmod 777","chmod 600","chmod 755"],1],
   ["Searching logs","grep finds matching lines, for example: grep Failed auth.log","What does grep do?",["Deletes lines","Finds matching text","Copies files"],1]],
  Expert: [
   ["SUID files","A SUID program runs with its owner's rights. Unexpected root-owned SUID files can allow privilege escalation. Audit them: find / -perm -4000","Why audit SUID files?",["They use disk space","They may give higher privileges","They slow the network"],1],
   ["Listening services","ss -tulpn shows listening ports and, with enough rights, the programs using them.","Which shows listening ports?",["ss -tulpn","ls -l","chmod +x"],0]]
 },
 Networking: {
  Beginner: [
   ["IP addresses","An IP address identifies a device on a network. 192.168.x.x addresses are private.","Which is a private address?",["8.8.8.8","192.168.1.10","1.1.1.1"],1],
   ["DNS","DNS turns names such as example.com into IP addresses.","What does DNS do?",["Encrypts files","Finds the IP for a name","Charges devices"],1]],
  Intermediate: [
   ["TCP and UDP","TCP sets up a connection and resends lost data. UDP skips that for speed.","Which resends lost data?",["UDP","TCP","Neither"],1],
   ["Ports","Ports point to services: SSH 22, DNS 53, HTTPS 443.","Which port is SSH?",["22","53","443"],0]],
  Expert: [
   ["ARP spoofing","ARP has no built-in authentication, so a local attacker can claim another device's address. Dynamic ARP Inspection on switches helps.","What helps defend against it?",["A longer hostname","Dynamic ARP Inspection","More RAM"],1],
   ["Segmentation","Splitting a network with VLANs and firewall rules limits how far an attacker can move.","Why segment?",["To limit movement","To remove logs","To share passwords"],0]]
 },
 "Web security": {
  Beginner: [
   ["How the web works","A browser sends a request to a server, which sends back a response with a status code such as 200 or 404.","What does status 404 mean?",["Success","Not found","Server crashed"],1],
   ["HTTPS","HTTPS encrypts traffic between browser and server. It does not prove the site is honest.","Does HTTPS guarantee a site is safe?",["Yes","No"],1]],
  Intermediate: [
   ["Cross-site scripting","XSS happens when untrusted input runs as script in a page. Encode output and avoid inserting raw HTML.","Which helps prevent XSS?",["Output encoding","A bigger server","Shorter passwords"],0],
   ["Cookies","HttpOnly stops scripts reading a cookie. Secure sends it only over HTTPS.","Which blocks script access?",["Secure","HttpOnly","Path"],1]],
  Expert: [
   ["Broken access control","The server must check on every request that this user may access this item. Hiding a button is not enough.","Where must the check happen?",["In CSS","On the server","In the page title"],1],
   ["SSRF","Server-side request forgery tricks a server into calling addresses the attacker chooses. Allow only expected destinations.","A good defence is:",["An allowlist of destinations","A longer URL","Disabling HTTPS"],0]]
 },
 Cryptography: {
  Beginner: [
   ["Encryption","Encryption turns readable data into ciphertext. The correct key turns it back.","What is needed to decrypt?",["The right key","A faster phone","A username"],0],
   ["Encoding is not encryption","Base64 only changes the format. Anyone can reverse it.","Is Base64 secure for secrets?",["Yes","No"],1]],
  Intermediate: [
   ["Symmetric and asymmetric","Symmetric encryption uses one shared key. Asymmetric uses a public and private key pair.","Which key do you keep secret in a pair?",["Public","Private"],1],
   ["Integrity","A cryptographic hash changes when the data changes, so you can compare it with a trusted value.","A different hash means:",["The data differs","The file is encrypted","The network is slow"],0]],
  Expert: [
   ["Digital signatures","The sender signs with a private key and others verify with the public key.","Which key verifies a signature?",["Private","Public"],1],
   ["Authenticated encryption","AES-GCM protects secrecy and detects tampering. Never reuse a nonce with the same key.","With AES-GCM, nonces must be:",["Reused","Unique for each key","Secret passwords"],1]]
 }
};
// Lesson title: [detailed note, real-world example]
const notes = {
 "Finding your way":["Linux arranges files in one tree starting at /. Your home folder is usually /home/yourname. 'cd ..' goes up one level and 'ls -a' also shows hidden files.","An analyst logs into a web server, runs cd /var/log and then ls to find the logs before investigating."],
 "Reading files":["Use cat for short files, less for long ones (press q to quit), head for the first lines and tail for the last. 'tail -f' follows a file as it grows.","While users report login problems, an admin runs tail -f on the login log to watch attempts live."],
 "Permissions":["Permissions apply to the owner, the group and others. Read is 4, write is 2, execute is 1, so 6 means read and write. Give only what is needed.","SSH refuses to use a private key that other users can read. Running chmod 600 on the key fixes it."],
 "Searching logs":["grep searches line by line. -i ignores case, -c counts matches and -r searches folders. A pipe (|) sends one command's output into another.","Hundreds of 'Failed password' lines from one address within a minute suggest a password guessing attack."],
 "SUID files":["SUID is useful: passwd needs it to update protected files. The danger is a flawed or unnecessary SUID program, especially one owned by root. Compare results with a known clean system.","PwnKit (CVE-2021-4034) was a flaw in the SUID program pkexec that let local users become root on many Linux systems."],
 "Listening services":["The flags mean TCP, UDP, listening, processes and numeric. A service on 127.0.0.1 is local only; one on 0.0.0.0 accepts connections on all IPv4 interfaces.","An admin finds a database listening on 0.0.0.0 although only the local app uses it, and restricts it to 127.0.0.1."],
 "IP addresses":["Private ranges are 10.x.x.x, 172.16 to 172.31, and 192.168.x.x. A router usually uses NAT so many private devices share one public address.","Your phone and laptop on home Wi-Fi have different private addresses but usually appear online with the same public one."],
 "DNS":["Your device asks a resolver, which finds the answer from other DNS servers and remembers it for a while. If DNS fails, sites seem down even when they are running.","In 2016 the Mirai botnet flooded the DNS provider Dyn, making major sites such as Twitter and Netflix hard to reach."],
 "TCP and UDP":["TCP starts with a three-step handshake: SYN, SYN-ACK, ACK. It keeps data in order. UDP just sends, so the application handles any loss.","A file download uses TCP so nothing goes missing. A voice call often uses UDP because late audio is useless."],
 "Ports":["An IP address finds the device and a port finds the service on it. An open port is not automatically a flaw, but each one should have a reason.","Internet bots constantly try passwords on exposed SSH ports. Using keys and turning off password login blocks that guessing."],
 "ARP spoofing":["ARP matches IP addresses to hardware addresses on a local network. A false reply can send your traffic through an attacker's device. HTTPS protects the content.","On a shared network, an attacker pretends to be the router so that other people's traffic passes through their laptop."],
 "Segmentation":["Put guests, staff, servers and cameras in separate zones and allow only the traffic each needs. One infected device then cannot reach everything.","In the 2013 Target breach, attackers entered using a heating contractor's credentials and reached payment systems."],
 "The CIA triad":["Use the triad to ask what could go wrong: who might see the data, who might change it and what happens if it is unavailable.","In a school system: leaked marks break confidentiality, altered marks break integrity and a crashed portal breaks availability."],
 "Strong passwords":["Length matters a lot. A passphrase of several random words is strong and easier to remember. Never reuse it.","In credential stuffing, attackers take passwords leaked from one site and try them on email, banking and social accounts."],
 "Phishing":["Warning signs are urgency, fear, prizes, strange links and requests for a PIN or code. It also happens by SMS and phone calls.","A caller claims money was sent to you by mistake on M-Pesa and pressures you to return it. Check your real balance first."],
 "How the web works":["Common methods are GET to fetch and POST to send. Codes starting 2 mean success, 3 redirect, 4 a problem with the request and 5 a server error.","Open your browser's developer tools, choose Network and reload a page to see each request."],
 "HTTPS":["TLS checks the site's certificate and encrypts the connection. Scammers can get certificates too, so always read the domain name.","A fake bank page can show a padlock while its address is slightly misspelled."],
 "Cross-site scripting":["Script running in your page can act as the logged-in user. In JavaScript, use textContent for user input instead of innerHTML.","The 2005 Samy worm used XSS on MySpace and spread to about a million profiles in under a day."],
 "Cookies":["Sites use cookies to remember your session. A stolen session cookie may let someone in without your password. SameSite also limits cross-site sending.","Logging out on a shared computer matters because it should end the session on the server."],
 "Broken access control":["A common case is changing an ID in a URL and seeing someone else's record. Deny by default and check ownership every time.","If /invoice?id=101 is yours and id=102 shows another customer's invoice, the server is not checking ownership."],
 "SSRF":["It appears where a server fetches a link you supply, such as an image import. The server may reach internal services that you cannot.","In the 2019 Capital One breach, SSRF helped an attacker get cloud credentials and access customer data."],
 "Encryption":["Data needs protection both while travelling and while stored. Losing the key can mean losing the data.","If a phone with storage encryption and a strong screen lock is stolen, its files are much harder to read."],
 "Encoding is not encryption":["Encoding helps systems carry data correctly. It uses no secret key, so it gives no confidentiality.","A developer hides a password as Base64 in website code. Any visitor can decode it in seconds."],
 "Symmetric and asymmetric":["Symmetric encryption is fast but both sides need the key. Asymmetric methods help them authenticate or agree on keys safely.","HTTPS uses public-key methods during setup, then fast symmetric encryption for the data."],
 "Integrity":["A hash is a fingerprint of data. It only proves something if the reference value comes from a trusted source.","Before installing a Linux ISO, compare its SHA-256 value with the one the project publishes."],
 "Digital signatures":["A signature shows that the private key holder signed it and that the content has not changed. Protect the private key carefully.","Your phone checks signatures so that an app update must come from the same signer."],
 "Authenticated encryption":["A nonce is a value used once. It need not be secret, but repeating it with the same key in AES-GCM badly weakens security.","Messaging and web connections use authenticated encryption so altered data is rejected."],
 "Hashing":["Hashing is one-way, so a site checks a login by hashing what you type and comparing. Fast hashes like plain SHA-256 are poor for passwords.","LinkedIn's 2012 leak exposed unsalted SHA-1 password hashes, and many were cracked."],
 "SQL injection":["The attacker types SQL where ordinary text is expected. Prepared statements send the command and the data separately. Also limit database permissions.","The UK company TalkTalk suffered a 2015 breach through SQL injection, exposing customer data."],
 "Incident response":["Containment stops the spread, for example by isolating the host. Keep evidence and record what you did and when.","A laptop starts encrypting shared files. The team disconnects it, then finds how it was infected and restores from backups."],
 "Threat modelling":["Draw how data moves, then ask what can go wrong at each step and choose a control. Do it before building.","For a payment app, logs that record who approved each transfer reduce disputes and repudiation."],
 "Zero trust":["Access depends on identity, device health and context, checked continually, with the least privilege needed.","A staff member on office Wi-Fi still needs MFA and can open only the systems their job requires."]
};
const done = new Set();
let path = "Linux", level = "Beginner";
const el = id => document.getElementById(id);
const make = (tag, text) => { const n = document.createElement(tag); if (text) n.textContent = text; return n; };
function tabs(id, names, current, pick) {
  el(id).replaceChildren(...names.map(name => {
    const b = make("button", name);
    b.setAttribute("aria-pressed", name === current);
    b.onclick = () => { pick(name); show(); };
    return b;
  }));
}
function progress() {
  const list = data[path][level];
  const n = list.filter(l => done.has(l[0])).length;
  el("bar").max = list.length; el("bar").value = n;
  el("count").textContent = `${path}, ${level}: ${n} of ${list.length} passed`;
}
function show() {
  tabs("paths", Object.keys(data), path, v => path = v);
  tabs("levels", Object.keys(data[path]), level, v => level = v);
  el("lessons").replaceChildren(...data[path][level].map(([title, text, q, opts, answer]) => {
    const d = make("details"), box = make("div"), fb = make("p");
    box.className = "opts"; fb.setAttribute("aria-live", "polite");
    opts.forEach((o, i) => {
      const b = make("button", o);
      b.onclick = () => {
        const right = i === answer;
        fb.textContent = right ? "Correct. Lesson passed." : "Not yet. Read again and retry.";
        fb.style.color = right ? "var(--accent)" : "var(--bad)";
        if (right) { done.add(title); progress(); }
      };
      box.append(b);
    });
    const [note, example] = notes[title] || ["", ""];
    d.append(make("summary", title), make("p", text), make("p", note), make("h3", "Real-world example"), make("p", example), make("strong", q), box, fb);
    return d;
  }));
  progress();
}
const cmds = {
  "help": "Try: pwd, ls, whoami, cat notes.txt, grep Failed auth.log, ss -tulpn, ip a, clear",
  "pwd": "/home/student",
  "ls": "auth.log  notes.txt",
  "whoami": "student",
  "cat notes.txt": "Change default passwords and close unused ports.",
  "grep Failed auth.log": "Failed password for root from 203.0.113.5\nFailed password for admin from 203.0.113.5",
  "ss -tulpn": "tcp LISTEN 0.0.0.0:22\ntcp LISTEN 0.0.0.0:443",
  "ip a": "eth0: inet 192.168.1.10/24"
};
el("cmd").addEventListener("keydown", e => {
  if (e.key !== "Enter") return;
  const c = e.target.value.trim(); e.target.value = "";
  if (!c) return;
  if (c === "clear") { el("out").textContent = ""; return; }
  const reply = Object.hasOwn(cmds, c) ? cmds[c] : "Not available in this practice terminal. Type help.";
  el("out").textContent += `$ ${c}\n${reply}\n`;
  el("out").scrollTop = el("out").scrollHeight;
});
// Tool: [name, what it is used for, example]
const tools = [
 ["Nmap","Finds live hosts, open ports and services","nmap -sV 192.168.1.10"],
 ["Wireshark","Captures and inspects network packets","Filter: dns"],
 ["tcpdump","Captures packets from the terminal","sudo tcpdump -i eth0 port 53"],
 ["Burp Suite","Inspects and tests web app requests","Proxy your own lab app, then review requests"],
 ["grep","Searches text and logs","grep Failed auth.log"],
 ["ss","Shows open sockets and listening ports","ss -tulpn"],
 ["chmod","Changes file permissions","chmod 600 key.pem"],
 ["ssh","Logs in to a remote machine securely","ssh student@192.168.1.10"],
 ["sha256sum","Checks that a file has not changed","sha256sum file.iso"],
 ["John the Ripper","Audits password strength on hashes you are allowed to test","john hashes.txt"],
 ["ping","Checks whether a host answers","ping -c 4 192.168.1.1"],
 ["dig","Looks up DNS records","dig example.com"]
];
function showTools() {
  const q = el("find").value.toLowerCase();
  const found = tools.filter(t => t.join(" ").toLowerCase().includes(q));
  el("tools").replaceChildren(...found.map(([name, use, example]) => {
    const d = make("details");
    d.append(make("summary", name), make("p", use), make("code", example));
    return d;
  }));
  if (!found.length) el("tools").append(make("p", "No tool matches. Try a shorter word."));
}
el("find").addEventListener("input", showTools);
showTools();
show();
