import {Budget,Category,FixedExpense,FixedPayment,RecordItem,Recurring,defaults,seedBudgets,seedFixedExpenses,seedRecords,seedRecurring} from './data';

export type AppState={records:RecordItem[];categories:Category[];budgets:Budget[];recurring:Recurring[];fixedExpenses:FixedExpense[];fixedPayments:FixedPayment[];savingsTargets:Record<string,number>;fixedSalary:{enabled:boolean;amount:number};incomeClassificationVersion?:number};

const get=<T,>(key:string,fallback:T):T=>{try{const v=localStorage.getItem(key);return v?JSON.parse(v):fallback}catch{return fallback}};
const demoRecordIds=new Set([...Array.from({length:31},(_,i)=>`e${i+1}`),...Array.from({length:8},(_,i)=>`i${i+1}`)]);
const demoBudgetIds=new Set(Array.from({length:9},(_,i)=>`b${i}`));
const demoRecurringIds=new Set(['r1','r2','r3']);
const snapshotKey='moneymeter-state-v1';

export const initialTheme=()=>get<'light'|'dark'|'system'>('rupee-theme','system');
export const initialGoogleClientId=()=>get<string>('moneymeter-google-client-id','');

export function migrateFixedPayments(records:RecordItem[],fixedExpenses:FixedExpense[]):FixedPayment[]{
  return records.flatMap(record=>{
    if(record.kind!=='expense')return [];
    const plan=fixedExpenses.find(f=>record.id.startsWith(`fixedpay-${f.id}-`));
    if(!plan)return [];
    const month=record.id.slice(`fixedpay-${plan.id}-`.length,`fixedpay-${plan.id}-`.length+7);
    if(!/^\d{4}-\d{2}$/.test(month))return [];
    return [{id:`legacy-${record.id}`,fixedExpenseId:plan.id,month,amount:record.amount,date:record.date,expenseId:record.id}];
  });
}

export function migrateIncomeClassification(records:RecordItem[]):RecordItem[]{
  return records.map(record=>record.kind==='income'&&record.sourceType==='Salary'&&!record.id.startsWith('fixed-salary-')
    ? {...record,sourceType:'Additional'}
    : record);
}

export function loadState():AppState{
  const saved=get<Partial<AppState>|null>(snapshotKey,null);
  const savedRecords=(saved?.records||get<RecordItem[]>('rupee-records',seedRecords)).filter(r=>!demoRecordIds.has(r.id));
  const records=(saved?.incomeClassificationVersion||0)<1?migrateIncomeClassification(savedRecords):savedRecords;
  const categories=saved?.categories||get<Category[]>('rupee-categories',defaults);
  const budgets=(saved?.budgets||get<Budget[]>('rupee-budgets',seedBudgets)).filter(b=>!demoBudgetIds.has(b.id));
  const recurring=(saved?.recurring||get<Recurring[]>('rupee-recurring',seedRecurring)).filter(r=>!demoRecurringIds.has(r.id));
  const fixedExpenses=saved?.fixedExpenses||get<FixedExpense[]>('rupee-fixed-expenses',seedFixedExpenses);
  const fixedPayments=saved?.fixedPayments||get<FixedPayment[]|null>('rupee-fixed-payments',null)||migrateFixedPayments(records,fixedExpenses);
  return {records,categories,budgets,recurring,fixedExpenses,fixedPayments,savingsTargets:saved?.savingsTargets||get<Record<string,number>>('rupee-savings-targets',{}),fixedSalary:saved?.fixedSalary||get('rupee-fixed-salary',{enabled:false,amount:0}),incomeClassificationVersion:1};
}

export function saveState(state:AppState){
  try{localStorage.setItem(snapshotKey,JSON.stringify(state))}catch{}
  Object.entries(state).forEach(([key,value])=>save(key,value));
}

export const save=(key:string,value:unknown)=>{try{localStorage.setItem(`rupee-${key}`,JSON.stringify(value))}catch{}};
