import {useState} from 'react';
import {Check,CloudDownload,CloudUpload,Monitor,Moon,Sun} from 'lucide-react';

type Theme='light'|'dark'|'system';
export default function SettingsPanel({theme,setTheme,clientId,onClientIdChange,driveBusy,onBackup,onRestore,isNative=false}:{theme:Theme;setTheme:(theme:Theme)=>void;clientId:string;onClientIdChange:(clientId:string)=>void;driveBusy:boolean;onBackup:()=>void;onRestore:()=>void;isNative?:boolean}){
  const [showHelp,setShowHelp]=useState(false);
  return <>
    <section className="panel settings-panel"><div className="settings-heading"><div><span className="eyebrow">APPEARANCE</span><h3>Choose your atmosphere</h3><p>System mode follows your device. Your choice is saved here.</p></div></div>
      <div className="theme-options">{(['light','dark','system'] as const).map((t,i)=>{const Icon=[Sun,Moon,Monitor][i];return <button className={`theme-option ${theme===t?'selected':''}`} key={t} onClick={()=>setTheme(t)}><Icon size={18}/><b>{t[0].toUpperCase()+t.slice(1)}</b>{theme===t&&<Check size={15}/>}</button>})}</div>
    </section>
    <section className="panel settings-panel drive-settings"><div className="settings-heading"><div><span className="eyebrow">BACKUP & RESTORE</span><h3>Keep a copy in your Google Drive</h3><p>{isNative?'Your data stays on this phone. Google will ask you to choose an account and allow Drive access the first time.':'Your data stays in this browser and is saved automatically.'} Drive backups are stored in a visible “MoneyMeter Backups” folder.</p></div></div>
      {!isNative&&<label className="field-label">Google OAuth web client ID<input value={clientId} onChange={e=>onClientIdChange(e.target.value)} placeholder="1234567890-abc…apps.googleusercontent.com" autoComplete="off"/></label>}
      <div className="drive-actions"><button className="primary-button" onClick={onBackup} disabled={driveBusy||(!isNative&&!clientId.trim())}><CloudUpload size={16}/>{driveBusy?'Working…':'Back up to Google Drive'}</button><button className="secondary-button" onClick={onRestore} disabled={driveBusy||(!isNative&&!clientId.trim())}><CloudDownload size={16}/>Restore from Drive</button></div>
      <button className="text-button setup-toggle" onClick={()=>setShowHelp(v=>!v)}>{showHelp?'Hide setup steps':'How to connect Google Drive'}</button>
      {showHelp&&<div className="drive-help"><ol>{isNative?<><li>In Google Cloud Console, enable the Google Drive API and create an Android OAuth client for <code>com.moneymeter.app</code> using this build's signing SHA-1.</li><li>Tap Back up or Restore and choose your Google account when prompted.</li></>:<><li>In Google Cloud Console, create a project, enable the Google Drive API, and create an OAuth client ID for a Web application.</li><li>Add this preview origin as an authorized JavaScript origin: <code>http://localhost:5175</code>.</li><li>Paste the client ID above. No client secret or app backend is used.</li></>}</ol><p>MoneyMeter asks for Google’s <code>drive.file</code> permission and only reads or updates the backup file it created.</p><a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noreferrer">Open Google Cloud credentials ↗</a></div>}
    </section>
    <section className="panel settings-panel"><div className="settings-heading"><div><span className="eyebrow">YOUR DATA</span><h3>Your MoneyMeter data stays on this device</h3><p>Transactions, income, categories, budgets, reminders, and theme are saved locally. Back up to Google Drive whenever you choose.</p></div></div><div className="settings-foot">MoneyMeter · Personal finance, thoughtfully tracked</div></section>
  </>;
}

