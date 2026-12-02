import {Capacitor, registerPlugin} from '@capacitor/core';

type GoogleTokenResponse={access_token?:string;error?:string;error_description?:string};
type GoogleTokenClient={requestAccessToken:(options?:{prompt?:string})=>void};
type NativeDriveAuth={authorize:()=>Promise<{accessToken:string}>};
const NativeGoogleDriveAuth=registerPlugin<NativeDriveAuth>('GoogleDriveAuth');
declare global{interface Window{google?:{accounts?:{oauth2?:{initTokenClient:(options:{client_id:string;scope:string;callback:(response:GoogleTokenResponse)=>void;error_callback?:(error:unknown)=>void})=>GoogleTokenClient}}}}}

const DRIVE_SCOPE='https://www.googleapis.com/auth/drive.file';
const FOLDER_NAME='MoneyMeter Backups';
const FILE_NAME='moneymeter-backup.json';
let gisLoading:Promise<void>|null=null;

async function tokenFor(clientId:string):Promise<string>{
  if(Capacitor.getPlatform()==='android'){
    const result=await NativeGoogleDriveAuth.authorize();
    if(!result.accessToken)throw new Error('Google did not return Drive access. Please try again.');
    return result.accessToken;
  }
  if(Capacitor.isNativePlatform())throw new Error('Google Drive backup is not configured for this mobile platform yet.');
  if(!clientId.trim())throw new Error('Enter your Google OAuth web client ID first.');
  if(!window.google?.accounts?.oauth2){
    gisLoading??=new Promise<void>((resolve,reject)=>{
      const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;script.defer=true;
      script.onload=()=>resolve();script.onerror=()=>reject(new Error('Google sign-in could not load. Check your internet connection.'));document.head.append(script);
    });
    await gisLoading;
  }
  const oauth=window.google?.accounts?.oauth2;
  if(!oauth)throw new Error('Google sign-in is unavailable in this browser.');
  return new Promise((resolve,reject)=>{
    const client=oauth.initTokenClient({client_id:clientId.trim(),scope:DRIVE_SCOPE,callback:(response)=>response.access_token?resolve(response.access_token):reject(new Error(response.error_description||response.error||'Google authorization was not granted.')),error_callback:(error)=>reject(new Error(String(error)))});
    client.requestAccessToken({prompt:''});
  });
}

async function api(token:string,path:string,init:RequestInit={}):Promise<Response>{
  const url=path.startsWith('https://')?path:`https://www.googleapis.com/drive/v3/${path}`;
  const response=await fetch(url,{...init,headers:{Authorization:`Bearer ${token}`,...init.headers}});
  if(!response.ok){let message=`Google Drive request failed (${response.status}).`;try{const body=await response.json();message=body.error?.message||message}catch{}throw new Error(message)}
  return response;
}

async function getOrCreateFolder(token:string):Promise<string>{
  const q=encodeURIComponent(`name='${FOLDER_NAME}' and mimeType='application/vnd.google-apps.folder' and trashed=false`);
  const result=await (await api(token,`files?q=${q}&spaces=drive&fields=files(id,name)`)).json();
  if(result.files?.[0]?.id)return result.files[0].id as string;
  const created=await (await api(token,'files',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:FOLDER_NAME,mimeType:'application/vnd.google-apps.folder'})})).json();
  return created.id as string;
}

export async function backupToGoogleDrive(clientId:string,backup:unknown):Promise<void>{
  const token=await tokenFor(clientId),folderId=await getOrCreateFolder(token);
  const q=encodeURIComponent(`name='${FILE_NAME}' and '${folderId}' in parents and trashed=false`);
  const result=await (await api(token,`files?q=${q}&spaces=drive&fields=files(id,name)`)).json();
  const existing=result.files?.[0]?.id as string|undefined;
  let fileId=existing;
  if(!fileId){
    const created=await (await api(token,'files',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:FILE_NAME,mimeType:'application/json',parents:[folderId]})})).json();
    fileId=created.id as string;
  }
  await api(token,`https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(backup)});
}

export async function restoreFromGoogleDrive(clientId:string):Promise<unknown>{
  const token=await tokenFor(clientId),folderId=await getOrCreateFolder(token);
  const q=encodeURIComponent(`name='${FILE_NAME}' and '${folderId}' in parents and trashed=false`);
  const result=await (await api(token,`files?q=${q}&spaces=drive&fields=files(id,name)`)).json();
  const fileId=result.files?.[0]?.id as string|undefined;
  if(!fileId)throw new Error('No MoneyMeter backup was found in your Google Drive.');
  const response=await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,{headers:{Authorization:`Bearer ${token}`}});
  if(!response.ok)throw new Error(`Could not download your Drive backup (${response.status}).`);
  return response.json();
}
