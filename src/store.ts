import {Budget,Category,FixedExpense,RecordItem,Recurring,defaults,seedBudgets,seedFixedExpenses,seedRecords,seedRecurring} from './data';

const get=<T,>(key:string,fallback:T):T=>{try{const v=localStorage.getItem(key);return v?JSON.parse(v):fallback}catch{return fallback}};
const demoRecordIds=new Set([...Array.from({length:31},(_,i)=>`e${i+1}`),...Array.from({length:8},(_,i)=>`i${i+1}`)]);
const demoBudgetIds=new Set(Array.from({length:9},(_,i)=>`b${i}`));
const demoRecurringIds=new Set(['r1','r2','r3']);

export const initialTheme=()=>get<'light'|'dark'|'system'>('rupee-theme','system');
export const initialGoogleClientId=()=>get<string>('moneymeter-google-client-id','');
export function loadState():{records:RecordItem[];categories:Category[];budgets:Budget[];recurring:Recurring[];fixedExpenses:FixedExpense[];savingsTargets:Record<string,number>;fixedSalary:{enabled:boolean;amount:number}}{
  const records=get<RecordItem[]>('rupee-records',seedRecords).filter(r=>!demoRecordIds.has(r.id));
  const categories=get<Category[]>('rupee-categories',defaults);
  const budgets=get<Budget[]>('rupee-budgets',seedBudgets).filter(b=>!demoBudgetIds.has(b.id));
  const recurring=get<Recurring[]>('rupee-recurring',seedRecurring).filter(r=>!demoRecurringIds.has(r.id));
  return {records,categories,budgets,recurring,fixedExpenses:get<FixedExpense[]>('rupee-fixed-expenses',seedFixedExpenses),savingsTargets:get<Record<string,number>>('rupee-savings-targets',{}),fixedSalary:get('rupee-fixed-salary',{enabled:false,amount:0})};
}
export const save=(key:string,value:unknown)=>localStorage.setItem(`rupee-${key}`,JSON.stringify(value));

