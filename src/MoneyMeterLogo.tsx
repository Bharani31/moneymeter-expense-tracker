type MoneyMeterLogoProps={size?:number};

export default function MoneyMeterLogo({size=36}:MoneyMeterLogoProps){
  return <svg className="moneymeter-logo" width={size} height={size} viewBox="0 0 108 108" role="img" aria-label="MoneyMeter logo">
    <rect width="108" height="108" rx="27" fill="#FFF8E9"/>
    <path d="M27 64C27 42 42 25 61 23c7 0 12 2 17 6" fill="none" stroke="#075540" strokeWidth="6" strokeLinecap="round"/>
    <path d="M78 30c7 6 10 14 10 23" fill="none" stroke="#F5AD1B" strokeWidth="6" strokeLinecap="round"/>
    <path d="M88 59c0 3-1 6-2 9" fill="none" stroke="#075540" strokeWidth="6" strokeLinecap="round"/>
    <path d="M54 60 72 38q2-2 4 0t0 4L58 64z" fill="#12A98F"/>
    <path d="M40 43h30l-3 6H42zM40 52h25l-3 6H42zM57 58c0 8-5 13-15 14l20 14H51L37 71v-6h7c6 0 9-2 10-7z" fill="#075540"/>
  </svg>;
}
