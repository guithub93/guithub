import React, { useState, useEffect } from 'react';
import { 
  initAuth, 
  googleSignIn, 
  logout, 
  fetchGmailMessages, 
  sendGmailEmail, 
  GmailMessage 
} from '../lib/gmail';
import { 
  Mail, 
  Send, 
  CheckCircle, 
  AlertCircle, 
  LogOut, 
  RefreshCw, 
  Search, 
  User, 
  Calendar, 
  ChevronRight, 
  Plus, 
  Inbox, 
  Eye, 
  X,
  Lock,
  ArrowRight
} from 'lucide-react';
import { User as FirebaseUser } from 'firebase/auth';

export default function GmailDashboard() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  
  // Gmail State
  const [emails, setEmails] = useState<GmailMessage[]>([]);
  const [isLoadingEmails, setIsLoadingEmails] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeEmail, setActiveEmail] = useState<GmailMessage | null>(null);
  const [activeTab, setActiveTab] = useState<'inbox' | 'compose'>('inbox');
  
  // Composer Form State
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);

  // Status/Error Messages
  const [errorMessage, setErrorMessage] = useState('');
  
  // Custom Confirmation Dialog Overlay State
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    type: 'send' | 'archive' | 'delete';
    title: string;
    description: string;
    meta?: any;
    onConfirm: () => void;
  }>({
    isOpen: false,
    type: 'send',
    title: '',
    description: '',
    onConfirm: () => {},
  });

  // Initialize Auth on Load
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, token) => {
        setUser(currentUser);
        setAccessToken(token);
        setIsAuthenticated(true);
        loadEmails(token);
      },
      () => {
        setUser(null);
        setAccessToken(null);
        setIsAuthenticated(false);
      }
    );
    return () => unsubscribe();
  }, []);

  // Fetch emails
  const loadEmails = async (token: string, search = '') => {
    setIsLoadingEmails(true);
    setErrorMessage('');
    try {
      const messages = await fetchGmailMessages(token, search);
      setEmails(messages);
    } catch (err: any) {
      console.error('Failed to load emails:', err);
      setErrorMessage('Could not load emails. Please verify your connection permission.');
    } finally {
      setIsLoadingEmails(false);
    }
  };

  const handleSignIn = async () => {
    setIsAuthenticating(true);
    setErrorMessage('');
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setAccessToken(result.accessToken);
        setIsAuthenticated(true);
        loadEmails(result.accessToken);
      }
    } catch (err: any) {
      console.error('Sign-in failed:', err);
      setErrorMessage('Authentication canceled or failed. Please check browser permissions.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await logout();
      setUser(null);
      setAccessToken(null);
      setIsAuthenticated(false);
      setEmails([]);
      setActiveEmail(null);
    } catch (err) {
      console.error('Sign-out failed:', err);
    }
  };

  // Pre-fill composer for replying
  const handleReplyTo = (email: GmailMessage) => {
    // Extract actual email address from 'From' header which is usually "Name <email@example.com>"
    let emailAddress = email.from;
    const match = email.from.match(/<([^>]+)>/);
    if (match && match[1]) {
      emailAddress = match[1];
    }
    
    setComposeTo(emailAddress);
    setComposeSubject(email.subject.startsWith('Re:') ? email.subject : `Re: ${email.subject}`);
    setComposeBody(`\n\n--- On ${email.date}, ${email.from} wrote:\n\n${email.body}`);
    setActiveTab('compose');
  };

  // Submit check with Custom Confirmation Dialog
  const triggerSendConfirmation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTo || !composeSubject || !composeBody) {
      setErrorMessage('Please fill in all email composer fields.');
      return;
    }

    setConfirmDialog({
      isOpen: true,
      type: 'send',
      title: 'Verify Outbound Proposal',
      description: `This action will transmit a live, professional email message from your personal Gmail account (${user?.email}) directly to the client recipient listed below.`,
      meta: { to: composeTo, subject: composeSubject },
      onConfirm: executeSendEmail
    });
  };

  // Action: actually execute sending
  const executeSendEmail = async () => {
    if (!accessToken) return;
    setIsSendingEmail(true);
    setErrorMessage('');
    setSendSuccess(false);

    try {
      const success = await sendGmailEmail(accessToken, composeTo, composeSubject, composeBody);
      if (success) {
        setSendSuccess(true);
        setComposeTo('');
        setComposeSubject('');
        setComposeBody('');
        // Hide success alert after 4 seconds
        setTimeout(() => setSendSuccess(false), 4000);
      }
    } catch (err: any) {
      console.error('Failed to send email:', err);
      setErrorMessage('Communication delivery failed. Ensure Google permission remains valid.');
    } finally {
      setIsSendingEmail(false);
      setConfirmDialog(prev => ({ ...prev, isOpen: false }));
    }
  };

  return (
    <section id="workspace" className="py-20 md:py-32 bg-[#0a0a0a] text-white border-t border-white/10 relative overflow-hidden">
      {/* Dynamic ambient grid background */}
      <div className="absolute top-0 right-1/2 translate-x-1/2 w-[700px] h-[350px] bg-blue-500/[0.02] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808003_1px,transparent_1px),linear-gradient(to_bottom,#80808003_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-[10px] tracking-widest uppercase text-blue-400 font-bold bg-blue-500/10 px-2.5 py-1 rounded-sm border border-blue-500/20 inline-block mb-3">
            Workspace Hub
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-light tracking-tight text-white leading-tight">
            Client Correspondence & <span className="font-serif italic text-blue-400">Project Desk</span>
          </h2>
          <p className="mt-3 text-white/60 text-xs md:text-sm leading-relaxed">
            Review design project inquiries, inspect inbound client requirements, and draft direct, data-backed conversion proposals using a secured Gmail-powered communication layer.
          </p>
        </div>

        {/* Workspace Card Interface */}
        <div className="bg-[#0c0c0c] border border-white/10 rounded-2xl overflow-hidden min-h-[480px] flex flex-col justify-between shadow-2xl relative">
          
          {/* Custom Confirmation Dialog Overlay */}
          {confirmDialog.isOpen && (
            <div className="absolute inset-0 bg-black/90 backdrop-blur-md z-30 flex items-center justify-center p-6 transition-all duration-300">
              <div className="max-w-md w-full bg-[#111] border border-blue-500/30 p-8 rounded-2xl shadow-2xl text-center space-y-6">
                <div className="inline-flex p-3 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
                  <AlertCircle className="h-6 w-6" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-display font-medium text-lg text-white">
                    {confirmDialog.title}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed">
                    {confirmDialog.description}
                  </p>
                </div>

                {confirmDialog.type === 'send' && confirmDialog.meta && (
                  <div className="bg-black/50 p-4 rounded-lg border border-white/5 text-left text-xs font-mono space-y-2">
                    <div>
                      <span className="text-zinc-500 uppercase block text-[9px]">To Recipient</span>
                      <span className="text-white font-medium">{confirmDialog.meta.to}</span>
                    </div>
                    <div className="border-t border-white/5 pt-2">
                      <span className="text-zinc-500 uppercase block text-[9px]">Subject Header</span>
                      <span className="text-blue-400 font-medium">{confirmDialog.meta.subject}</span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <button
                    onClick={() => setConfirmDialog(prev => ({ ...prev, isOpen: false }))}
                    className="px-4 py-2.5 rounded-sm border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Cancel Action
                  </button>
                  <button
                    onClick={confirmDialog.onConfirm}
                    className="px-4 py-2.5 rounded-sm bg-blue-500 text-black hover:bg-blue-400 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Confirm & Send
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Unauthenticated State View */}
          {!isAuthenticated ? (
            <div className="p-8 md:p-12 flex flex-col lg:flex-row items-center gap-10">
              <div className="lg:w-1/2 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-semibold">
                  <Lock className="h-3 w-3 text-blue-400" />
                  Secured Credentials Layer
                </div>
                
                <h3 className="font-display text-2xl md:text-3xl font-light text-white leading-tight">
                  Connect Your <span className="font-serif italic text-blue-400">Google Workspace</span>
                </h3>

                <p className="text-white/50 text-xs md:text-sm leading-relaxed">
                  Integrate your professional sandbox safely. By authenticating via Google, this layout accesses only specific, read-only inbox queries regarding product design opportunities, and lets you reply with custom, conversion-focused proposals directly.
                </p>

                <div className="space-y-3.5 pt-2">
                  <div className="flex items-start gap-3">
                    <span className="h-5 w-5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
                    <p className="text-white/70 text-xs leading-relaxed">
                      <strong>Client Requirements Analysis</strong>: Pull design inquiry messages, filtering out noise, directly into a bespoke workflow workspace.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="h-5 w-5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
                    <p className="text-white/70 text-xs leading-relaxed">
                      <strong>Proposal Generator</strong>: Pre-populate contextually relevant responses to optimize response conversion metrics.
                    </p>
                  </div>
                </div>

                {errorMessage && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-xs text-red-400">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="pt-4">
                  <button
                    onClick={handleSignIn}
                    disabled={isAuthenticating}
                    className="gsi-material-button w-full sm:w-auto inline-flex items-center justify-center cursor-pointer"
                    id="gsi-auth-btn"
                  >
                    <div className="gsi-material-button-state"></div>
                    <div className="gsi-material-button-content-wrapper">
                      <div className="gsi-material-button-icon">
                        <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                          <path fill="none" d="M0 0h48v48H0z"></path>
                        </svg>
                      </div>
                      <span className="gsi-material-button-contents font-sans font-medium text-sm">
                        {isAuthenticating ? 'Connecting Credentials...' : 'Sign in with Google'}
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Graphical Decorative Panel (no tech-larping logs, clean minimalist visual) */}
              <div className="lg:w-1/2 w-full p-8 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-center items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Inbox className="h-8 w-8" />
                </div>
                <h4 className="font-display font-medium text-sm text-white">Central Client Desk</h4>
                <p className="text-zinc-500 text-xs max-w-xs leading-relaxed">
                  Connect your primary Gmail workspace to securely query, respond, and close contracts directly inside your portfolio stage.
                </p>
                <div className="flex gap-2 text-[9px] font-mono tracking-widest text-zinc-600 uppercase border-t border-white/5 pt-4 w-full justify-center">
                  <span>SSL Encrypted</span>
                  <span>•</span>
                  <span>Direct OAUTH2</span>
                </div>
              </div>
            </div>
          ) : (
            
            /* Authenticated Hub Layout */
            <div className="flex flex-col h-full flex-grow">
              
              {/* Authenticated Header */}
              <div className="p-4 md:p-6 border-b border-white/10 bg-[#0e0e0e] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 block">Workspace User</span>
                    <span className="text-sm font-semibold text-white">{user?.displayName || 'Guilherme Schmitt'}</span>
                    <span className="text-[11px] font-mono text-blue-400/80 block">{user?.email}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                  {/* Tab Selectors */}
                  <div className="flex p-0.5 bg-black/40 rounded border border-white/10 shrink-0 w-full sm:w-auto">
                    <button
                      onClick={() => { setActiveTab('inbox'); setErrorMessage(''); }}
                      className={`px-4 py-1.5 rounded-sm text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                        activeTab === 'inbox'
                          ? 'bg-blue-500 text-black'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Project Inbox
                    </button>
                    <button
                      onClick={() => { setActiveTab('compose'); setErrorMessage(''); }}
                      className={`px-4 py-1.5 rounded-sm text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                        activeTab === 'compose'
                          ? 'bg-blue-500 text-black'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Draft Proposal
                    </button>
                  </div>

                  {/* Disconnect button */}
                  <button
                    onClick={handleSignOut}
                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 border border-white/10 rounded text-zinc-400 hover:text-white hover:bg-white/5 text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer w-full sm:w-auto"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Disconnect
                  </button>
                </div>
              </div>

              {/* Workspace Inner Section */}
              <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 min-h-[400px]">
                
                {/* INBOX TAB */}
                {activeTab === 'inbox' && (
                  <>
                    {/* Left Column: Email Index */}
                    <div className="lg:col-span-5 border-r border-white/10 flex flex-col justify-between bg-[#0a0a0a]/40">
                      
                      {/* Search Bar / Refresh */}
                      <div className="p-4 border-b border-white/10 flex items-center gap-2">
                        <div className="relative flex-grow">
                          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                loadEmails(accessToken || '', searchQuery);
                              }
                            }}
                            placeholder="Search inbox or use keywords..."
                            className="w-full bg-black/60 border border-white/10 rounded-md pl-9 pr-4 py-1.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500/50"
                          />
                        </div>
                        <button
                          onClick={() => loadEmails(accessToken || '', searchQuery)}
                          disabled={isLoadingEmails}
                          className="p-2 border border-white/10 rounded-md bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors shrink-0 disabled:opacity-50 cursor-pointer"
                          title="Refresh Inbox"
                        >
                          <RefreshCw className={`h-3.5 w-3.5 ${isLoadingEmails ? 'animate-spin' : ''}`} />
                        </button>
                      </div>

                      {/* Email List Content */}
                      <div className="flex-grow overflow-y-auto max-h-[360px] divide-y divide-white/5 custom-scrollbar">
                        {isLoadingEmails ? (
                          <div className="p-8 text-center space-y-3">
                            <span className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-blue-400 border-t-transparent" />
                            <p className="text-zinc-500 text-xs">Fetching correspondence archive...</p>
                          </div>
                        ) : emails.length === 0 ? (
                          <div className="p-8 text-center text-zinc-500 space-y-2">
                            <Inbox className="h-6 w-6 mx-auto text-zinc-600" />
                            <p className="text-xs">No client design inquiries found.</p>
                            <p className="text-[10px] text-zinc-600 max-w-[200px] mx-auto">Try typing a custom term above to scan your entire inbox.</p>
                          </div>
                        ) : (
                          emails.map((email) => {
                            const isActive = activeEmail?.id === email.id;
                            return (
                              <button
                                key={email.id}
                                onClick={() => setActiveEmail(email)}
                                className={`w-full text-left p-4 hover:bg-white/[0.02] transition-colors flex flex-col gap-1.5 cursor-pointer relative ${
                                  isActive ? 'bg-blue-500/[0.04] border-l-2 border-blue-400' : ''
                                }`}
                              >
                                <div className="flex justify-between items-start gap-2">
                                  <span className="text-[11px] font-bold text-white truncate max-w-[160px]">
                                    {email.from.replace(/<.*>/, '').trim()}
                                  </span>
                                  <span className="text-[9px] font-mono text-zinc-500 shrink-0 mt-0.5">
                                    {email.date}
                                  </span>
                                </div>
                                <h4 className="text-xs font-semibold text-blue-400/90 truncate">
                                  {email.subject}
                                </h4>
                                <p className="text-[11px] text-zinc-400 line-clamp-1">
                                  {email.snippet}
                                </p>
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>

                    {/* Right Column: Active Email Reader Detail View */}
                    <div className="lg:col-span-7 flex flex-col bg-black/10">
                      {activeEmail ? (
                        <div className="p-6 flex flex-col justify-between h-full space-y-6">
                          <div className="space-y-4">
                            
                            {/* Email Details Top Metadata */}
                            <div className="border-b border-white/10 pb-4 space-y-2">
                              <div className="flex justify-between items-start gap-4">
                                <h3 className="font-display font-medium text-base text-white leading-tight">
                                  {activeEmail.subject}
                                </h3>
                                <button
                                  onClick={() => handleReplyTo(activeEmail)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500 hover:bg-blue-400 text-black rounded-sm text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
                                >
                                  <Plus className="h-3 w-3" />
                                  Reply Design
                                </button>
                              </div>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] font-mono text-zinc-400">
                                <div>
                                  <span className="text-zinc-600">From:</span> {activeEmail.from}
                                </div>
                                <div className="sm:text-right">
                                  <span className="text-zinc-600">Date:</span> {activeEmail.date}
                                </div>
                              </div>
                            </div>

                            {/* Email Message Content Body */}
                            <div className="text-xs md:text-sm text-zinc-300 leading-relaxed max-h-[260px] overflow-y-auto whitespace-pre-wrap font-sans bg-black/30 p-4 rounded-xl border border-white/5 custom-scrollbar">
                              {activeEmail.body}
                            </div>
                          </div>

                          <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                            <span className="text-[10px] font-mono text-zinc-600 uppercase self-center">Guilherme Schmitt • Collaboration Desk</span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex-grow flex flex-col items-center justify-center p-8 text-center text-zinc-500 space-y-2">
                          <Eye className="h-8 w-8 text-zinc-700" />
                          <p className="text-xs">Select any email from the left sidebar index to read message details.</p>
                        </div>
                      )}
                    </div>
                  </>
                )}

                {/* COMPOSE/DRAFT PROPOSAL TAB */}
                {activeTab === 'compose' && (
                  <div className="lg:col-span-12 p-6 md:p-8">
                    <form onSubmit={triggerSendConfirmation} className="space-y-5 max-w-3xl mx-auto">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <h3 className="font-display font-medium text-sm text-white uppercase tracking-wider">
                          Outbound Client Proposal
                        </h3>
                        <span className="text-[10px] font-mono text-zinc-500">Live Gmail Transmitter</span>
                      </div>

                      {sendSuccess && (
                        <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center gap-3 text-xs text-blue-400">
                          <CheckCircle className="h-5 w-5 shrink-0" />
                          <div>
                            <p className="font-bold">Proposal dispatched successfully!</p>
                            <p className="text-white/50 text-[11px] mt-0.5">The client will receive the message in their standard inbox immediately.</p>
                          </div>
                        </div>
                      )}

                      {errorMessage && (
                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-xs text-red-400">
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          <span>{errorMessage}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* To Field */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block">
                            Recipient Client Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={composeTo}
                            onChange={(e) => setComposeTo(e.target.value)}
                            placeholder="e.g., director@startup.com"
                            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500/50"
                          />
                        </div>

                        {/* Subject Field */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block">
                            Proposal Subject *
                          </label>
                          <input
                            type="text"
                            required
                            value={composeSubject}
                            onChange={(e) => setComposeSubject(e.target.value)}
                            placeholder="e.g., Conversion Optimization Proposal"
                            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500/50"
                          />
                        </div>
                      </div>

                      {/* Body Field */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block flex justify-between">
                          <span>Outbound Message Body *</span>
                          <span className="text-zinc-600 text-[9px]">Text only formats</span>
                        </label>
                        <textarea
                          required
                          value={composeBody}
                          onChange={(e) => setComposeBody(e.target.value)}
                          rows={8}
                          placeholder="Compose your customized project outline, deliverables timeline, and pricing estimates..."
                          className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500/50 resize-none font-sans"
                        />
                      </div>

                      <div className="pt-2 flex justify-between items-center gap-4">
                        <button
                          type="button"
                          onClick={() => {
                            setComposeTo('');
                            setComposeSubject('');
                            setComposeBody('');
                          }}
                          className="px-4 py-2.5 border border-white/10 hover:border-white/20 text-zinc-400 hover:text-white rounded text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                        >
                          Clear Draft
                        </button>

                        <button
                          type="submit"
                          disabled={isSendingEmail}
                          className="inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-400 text-black font-bold py-3 px-8 rounded-sm text-xs uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer"
                        >
                          {isSendingEmail ? (
                            <>
                              <span className="animate-spin rounded-full h-4 w-4 border-2 border-black border-t-transparent" />
                              Transmitting...
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4" />
                              Transmit Proposal
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
