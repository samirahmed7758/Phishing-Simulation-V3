// ═════════════════════════════════════════════════════════════
//  FUTURISTIC CYBERSECURITY EMAIL SIMULATION
// ═════════════════════════════════════════════════════════════

// Email scenarios database
const emailDatabase = [
  {
    from: "security@paypa1-alerts.com",
    subject: "URGENT: Verify your PayPal account immediately",
    preview: "Your account will be suspended in 24 hours unless you verify...",
    body: "Dear PayPal User,\n\nWe have detected suspicious activity on your account. To prevent permanent suspension, you must verify your identity within 24 hours.\n\nClick the link below to complete verification immediately.\n\nFailure to act will result in permanent account closure.",
    link: "http://paypa1-secure-verification.xyz/verify?user=12345",
    timestamp: "2 min ago",
    isThreat: true,
    explanation: "🚨 MALICIOUS THREAT DETECTED!\n\nRed Flags:\n• Domain uses '1' instead of 'l' in PayPal (paypa1)\n• Creates false urgency (24-hour deadline)\n• Suspicious link domain (.xyz)\n• Threatens permanent suspension\n• Generic greeting 'Dear PayPal User'\n\nLegitimate PayPal emails come from @paypal.com and never threaten immediate suspension."
  },
  {
    from: "noreply@github.com",
    subject: "New SSH key added to your account",
    preview: "A new SSH key was added to your GitHub account 5 minutes ago...",
    body: "Hi there,\n\nA new SSH key was recently added to your GitHub account.\n\nFingerprint: SHA256:nThbg6kXUpJWGl7E1IGOCspRomTxdCARLviKw6E5SY8\n\nIf this was you, no action is needed. If you did not add this key, please review your account security settings immediately.",
    link: "https://github.com/settings/keys",
    timestamp: "5 min ago",
    isThreat: false,
    explanation: "✅ VERIFIED SAFE\n\nLegitimate Indicators:\n• Official @github.com domain\n• Link points to real github.com\n• Informational, not threatening\n• Provides specific technical details (fingerprint)\n• Calm, professional tone\n• No demands for immediate action\n\nThis is a standard security notification from GitHub."
  },
  {
    from: "hr.department@secure-portal-hrms.net",
    subject: "ACTION REQUIRED: Update Direct Deposit Info",
    preview: "All employees must update banking information by EOD Friday...",
    body: "Hello Team Member,\n\nOur payroll system has been upgraded. All employees MUST re-enter their direct deposit information by end of business Friday.\n\nEmployees who do not update will have paychecks held.\n\nLog in with your company credentials to update now.",
    link: "http://secure-portal-hrms.net/payroll/login",
    timestamp: "15 min ago",
    isThreat: true,
    explanation: "🚨 MALICIOUS THREAT DETECTED!\n\nRed Flags:\n• External domain (not company's official domain)\n• Requests sensitive banking information\n• Creates urgency with Friday deadline\n• Threatens to hold paychecks\n• Generic greeting 'Team Member'\n• Suspicious domain name mimicking HR portal\n\nLegitimate HR communications use internal company domains and don't threaten to withhold pay."
  },
  {
    from: "support@netflix.com",
    subject: "Payment method update needed",
    preview: "We're having trouble with your current billing information...",
    body: "Hi,\n\nWe're having trouble with your current billing information. We'll try again, but in the meantime you may want to update your payment details.\n\nIf you recently updated your payment info, you can disregard this message.\n\nThanks,\nThe Netflix Team",
    link: "https://www.netflix.com/youraccount",
    timestamp: "1 hour ago",
    isThreat: false,
    explanation: "✅ VERIFIED SAFE\n\nLegitimate Indicators:\n• Official @netflix.com sender\n• Link to genuine netflix.com domain\n• Professional, calm tone\n• No threats or urgent deadlines\n• Acknowledges recent updates might cause this message\n• Standard billing reminder format\n\nThis is a legitimate Netflix billing notification."
  },
  {
    from: "prizes@winner-notification-intl.co",
    subject: "🎉 CONGRATULATIONS! You've won $5,000!",
    preview: "You have been selected as our grand prize winner! Claim now...",
    body: "DEAR LUCKY WINNER,\n\nCONGRATULATIONS! You have been randomly selected to receive a $5,000 Amazon Gift Card!\n\nTo claim your prize, you must:\n1. Verify your identity\n2. Pay a small processing fee of $19.99\n3. Claim within 48 hours or prize will be forfeited\n\nClick below to claim your prize NOW!",
    link: "http://winner-notification-intl.co/claim?id=84729",
    timestamp: "3 hours ago",
    isThreat: true,
    explanation: "🚨 MALICIOUS THREAT DETECTED!\n\nRed Flags:\n• You never entered any contest\n• Requests processing fee (classic scam)\n• Creates false urgency (48 hours)\n• Suspicious .co domain\n• All caps, excessive excitement\n• Generic 'DEAR LUCKY WINNER'\n• Unsolicited prize notification\n\nLegitimate prizes never require payment. This is an advance-fee scam."
  },
  {
    from: "alerts@amaz0n-order-updates.com",
    subject: "Order #847-2940571 Cancelled - Action Required",
    preview: "Your order for $349.99 has been automatically cancelled...",
    body: "Dear Amazon Customer,\n\nYour recent order has been CANCELLED due to payment verification failure.\n\nOrder #847-2940571\nTotal: $349.99\nItem: PlayStation 5 Console\n\nTo reinstate your order, verify your payment method within 2 hours or the item will be released back to inventory.\n\nClick below to verify now.",
    link: "http://amaz0n-order-updates.com/verify?order=847-2940571",
    timestamp: "30 min ago",
    isThreat: true,
    explanation: "🚨 MALICIOUS THREAT DETECTED!\n\nRed Flags:\n• Domain uses '0' instead of 'o' (amaz0n)\n• Creates urgency (2-hour deadline)\n• Link domain doesn't match Amazon\n• You likely didn't order this item\n• Generic 'Dear Amazon Customer'\n• Threatens to release item to create panic\n\nLegitimate Amazon emails come from @amazon.com only."
  },
  {
    from: "it-helpdesk@company.com",
    subject: "Scheduled Network Maintenance - Friday 11PM-2AM",
    preview: "Network maintenance scheduled for this Friday night...",
    body: "Hi Team,\n\nOur IT team will be performing scheduled network maintenance this Friday, October 27th, from 11:00 PM to 2:00 AM.\n\nDuring this time:\n• VPN access will be unavailable\n• Email services may be intermittent\n• Cloud storage will remain accessible\n\nPlease save your work before 11 PM.\n\nNo action required from you.\n\nIT Helpdesk",
    link: "",
    timestamp: "2 hours ago",
    isThreat: false,
    explanation: "✅ VERIFIED SAFE\n\nLegitimate Indicators:\n• Internal company domain (@company.com)\n• Standard IT maintenance notice\n• Specific date and time provided\n• No links or credential requests\n• Professional, informative tone\n• Explicitly states 'no action required'\n• Typical IT communication format\n\nThis is a routine internal IT notification."
  },
  {
    from: "security-team@micr0soft-account.com",
    subject: "Microsoft Account Security Alert",
    preview: "Unusual sign-in activity detected on your Microsoft account...",
    body: "Security Alert\n\nWe detected an unusual sign-in to your Microsoft account from:\nLocation: Moscow, Russia\nDevice: Unknown Windows PC\nTime: Today at 3:47 AM\n\nIf this wasn't you, your account may be compromised. Secure your account immediately by clicking below to reset your password.\n\nMicrosoft Account Team",
    link: "http://micr0soft-account.com/security/verify",
    timestamp: "45 min ago",
    isThreat: true,
    explanation: "🚨 MALICIOUS THREAT DETECTED!\n\nRed Flags:\n• Domain uses '0' instead of 'o' (micr0soft)\n• Link domain is fake (not microsoft.com)\n• Creates fear with foreign location\n• Generic 'Microsoft Account Team'\n• Pressures immediate password reset\n• Suspicious domain mimicking Microsoft\n\nLegitimate Microsoft emails come from @microsoft.com or @account.microsoft.com."
  },
  {
    from: "noreply@dropbox.com",
    subject: "Sarah Johnson shared a file with you",
    preview: "Sarah Johnson shared 'Q4_Budget_Report.xlsx' via Dropbox...",
    body: "Hi,\n\nSarah Johnson (sarah.johnson@company.com) shared a file with you.\n\nFile: Q4_Budget_Report.xlsx\nSize: 2.4 MB\n\nView and download this file on Dropbox. You may need to sign in or create a free account.\n\nThe Dropbox Team",
    link: "https://www.dropbox.com/s/abc123xyz789/Q4_Budget_Report.xlsx",
    timestamp: "1 hour ago",
    isThreat: false,
    explanation: "✅ VERIFIED SAFE\n\nLegitimate Indicators:\n• Official @dropbox.com domain\n• Link to genuine dropbox.com\n• Specific sender information included\n• Professional file-sharing notification\n• Standard Dropbox format\n• No urgent demands or threats\n\nThis is a legitimate Dropbox share notification. However, always verify unexpected files with the sender directly."
  },
  {
    from: "tax-refund@irs-treasury.gov.claim",
    subject: "IRS Tax Refund Notification - $2,847.00 Pending",
    preview: "You are eligible for a tax refund of $2,847.00...",
    body: "Internal Revenue Service\nTax Refund Department\n\nDear Taxpayer,\n\nAfter reviewing your tax return, we have determined you are eligible for a refund of $2,847.00.\n\nTo receive your refund, you must:\n1. Verify your identity\n2. Confirm your bank account details\n3. Complete the claim within 7 days\n\nClick below to claim your refund now.\n\nIRS Refund Processing Center",
    link: "http://irs-treasury.gov.claim/refund?ssn=xxx-xx-1234",
    timestamp: "4 hours ago",
    isThreat: true,
    explanation: "🚨 MALICIOUS THREAT DETECTED!\n\nRed Flags:\n• Fake IRS domain (.gov.claim is not legitimate)\n• IRS never initiates contact via email about refunds\n• Requests sensitive bank information\n• Creates urgency (7-day deadline)\n• SSN appears in the link (huge red flag)\n• Generic 'Dear Taxpayer'\n\nThe IRS communicates about refunds via official mail only, never email."
  }
];

// ═════════════════════════════════════════════════════════════
//  STATE MANAGEMENT
// ═════════════════════════════════════════════════════════════

let currentEmailIndex = 0;
let threatsDetected = 0;
let totalAttempts = 0;
let correctAnswers = 0;
let simulationActive = false;
let displayedEmails = [];

// ═════════════════════════════════════════════════════════════
//  DOM ELEMENTS
// ═════════════════════════════════════════════════════════════

const startBtn = document.getElementById('startBtn');
const emailContainer = document.getElementById('emailContainer');
const popupOverlay = document.getElementById('popupOverlay');
const closePopup = document.getElementById('closePopup');
const statusText = document.getElementById('statusText');
const timestamp = document.getElementById('timestamp');

// Stats
const threatsDetectedEl = document.getElementById('threatsDetected');
const accuracyEl = document.getElementById('accuracy');
const levelEl = document.getElementById('level');

// Popup elements
const popupTitle = document.getElementById('popupTitle');
const popupIcon = document.getElementById('popupIcon');
const popupFrom = document.getElementById('popupFrom');
const popupSubject = document.getElementById('popupSubject');
const popupBody = document.getElementById('popupBody');
const popupLink = document.getElementById('popupLink');
const linkContainer = document.getElementById('linkContainer');
const threatBtn = document.getElementById('threatBtn');
const safeBtn = document.getElementById('safeBtn');
const resultPanel = document.getElementById('resultPanel');
const resultContent = document.getElementById('resultContent');

// ═════════════════════════════════════════════════════════════
//  INITIALIZATION
// ═════════════════════════════════════════════════════════════

function init() {
  updateTimestamp();
  setInterval(updateTimestamp, 1000);
  
  startBtn.addEventListener('click', startSimulation);
  closePopup.addEventListener('click', closePopupModal);
  popupOverlay.addEventListener('click', (e) => {
    if (e.target === popupOverlay) closePopupModal();
  });
}

// ═════════════════════════════════════════════════════════════
//  UTILITY FUNCTIONS
// ═════════════════════════════════════════════════════════════

function updateTimestamp() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { 
    hour12: false, 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit' 
  });
  const dateStr = now.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  timestamp.textContent = `${dateStr} ${timeStr}`;
}

function updateStats() {
  threatsDetectedEl.textContent = threatsDetected;
  
  const accuracy = totalAttempts > 0 
    ? Math.round((correctAnswers / totalAttempts) * 100) 
    : 0;
  accuracyEl.textContent = `${accuracy}%`;
  
  const level = Math.floor(correctAnswers / 3) + 1;
  levelEl.textContent = level;
}

function updateStatus(message) {
  statusText.textContent = message;
}

// ═════════════════════════════════════════════════════════════
//  SIMULATION CONTROL
// ═════════════════════════════════════════════════════════════

function startSimulation() {
  simulationActive = true;
  startBtn.disabled = true;
  startBtn.textContent = 'SCAN ACTIVE';
  updateStatus('THREAT DETECTION ACTIVE - ANALYZING TRANSMISSIONS...');
  
  // Shuffle emails
  const shuffled = [...emailDatabase].sort(() => Math.random() - 0.5);
  displayedEmails = shuffled.slice(0, 6); // Show 6 emails
  
  renderEmails();
}

function renderEmails() {
  emailContainer.innerHTML = '';
  
  displayedEmails.forEach((email, index) => {
    const card = createEmailCard(email, index);
    emailContainer.appendChild(card);
    
    // Stagger animation
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 100);
  });
}

function createEmailCard(email, index) {
  const card = document.createElement('div');
  card.className = 'email-card';
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'all 0.5s ease';
  
  card.innerHTML = `
    <div class="email-sender">${email.from}</div>
    <div class="email-subject">${email.subject}</div>
    <div class="email-preview">${email.preview}</div>
    <div class="email-timestamp">${email.timestamp}</div>
  `;
  
  card.addEventListener('click', () => openEmail(email));
  
  return card;
}

// ═════════════════════════════════════════════════════════════
//  POPUP MODAL FUNCTIONS
// ═════════════════════════════════════════════════════════════

function openEmail(email) {
  currentEmailIndex = displayedEmails.indexOf(email);
  
  // Populate popup
  popupTitle.textContent = 'TRANSMISSION ANALYSIS';
  popupIcon.innerHTML = '📧';
  popupIcon.className = 'popup-icon alert';
  
  popupFrom.textContent = email.from;
  popupSubject.textContent = email.subject;
  popupBody.textContent = email.body;
  
  if (email.link) {
    linkContainer.style.display = 'grid';
    popupLink.textContent = email.link;
  } else {
    linkContainer.style.display = 'none';
  }
  
  // Reset result panel
  resultPanel.classList.remove('active', 'correct', 'wrong');
  resultContent.innerHTML = '';
  
  // Enable buttons
  threatBtn.disabled = false;
  safeBtn.disabled = false;
  
  // Show popup
  popupOverlay.classList.add('active');
  updateStatus('AWAITING THREAT ASSESSMENT...');
}

function closePopupModal() {
  popupOverlay.classList.remove('active');
  updateStatus('THREAT DETECTION ACTIVE - ANALYZING TRANSMISSIONS...');
}

// ═════════════════════════════════════════════════════════════
//  ASSESSMENT LOGIC
// ═════════════════════════════════════════════════════════════

threatBtn.addEventListener('click', () => assessEmail(true));
safeBtn.addEventListener('click', () => assessEmail(false));

function assessEmail(userSaysThreat) {
  const email = displayedEmails[currentEmailIndex];
  const correct = userSaysThreat === email.isThreat;
  
  totalAttempts++;
  if (correct) {
    correctAnswers++;
    if (email.isThreat) threatsDetected++;
  }
  
  // Disable buttons
  threatBtn.disabled = true;
  safeBtn.disabled = true;
  
  // Show result
  showResult(correct, email);
  updateStats();
}

function showResult(correct, email) {
  resultPanel.classList.add('active');
  resultPanel.classList.add(correct ? 'correct' : 'wrong');
  
  const icon = correct ? '✅' : '❌';
  const status = correct ? 'CORRECT ASSESSMENT' : 'INCORRECT ASSESSMENT';
  
  resultContent.innerHTML = `
    <div style="font-family: 'Orbitron', sans-serif; font-size: 1.2rem; margin-bottom: 15px; color: ${correct ? 'var(--neon-green)' : 'var(--neon-red)'};">
      ${icon} ${status}
    </div>
    <div style="line-height: 1.8; white-space: pre-line;">
      ${email.explanation}
    </div>
  `;
  
  if (correct) {
    updateStatus('✓ CORRECT ASSESSMENT - THREAT NEUTRALIZED');
  } else {
    updateStatus('✗ INCORRECT ASSESSMENT - REVIEW THREAT INDICATORS');
  }
  
  // Mark email card
  const cards = document.querySelectorAll('.email-card');
  const currentCard = cards[currentEmailIndex];
  if (currentCard) {
    currentCard.classList.add(email.isThreat ? 'threat' : 'safe');
  }
}

// ═════════════════════════════════════════════════════════════
//  START APPLICATION
// ═════════════════════════════════════════════════════════════

init();
