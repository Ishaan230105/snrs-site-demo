import './Login.css';

export default function Login() {
  return (
    <div className="login-page">
      <div className="login-container centered-container">
        
        <div className="login-header">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
            <h1>Firm Portal</h1>
            <p>Staff access gateway</p>
        </div>

        <div className="login-box inbox-box-full">
            <h3>Firm Inbox</h3>
            <p>Access official firm communications, client emails, and incoming resumes.</p>
            
            {/* Forces the Google Account Chooser screen so personal emails don't auto-login */}
            <a 
                href="https://accounts.google.com/AccountChooser?service=mail&continue=https://mail.google.com/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-solid-navy"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                Access Gmail Inbox
            </a>
        </div>

      </div>
    </div>
  );
}