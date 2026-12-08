export type Expense = { id:string; kind:'expense'; amount:number; category:string; date:string; merchant:string; method:string; description:string };
export type Income = { id:string; kind:'income'; amount:number; sourceType:'Salary'|'Additional'; source:string; date:string; description:string };
export type RecordItem = Expense | Income;
export type Category = { name:string; color:string; icon:string; custom?:boolean };
export type Budget = { id:string; category:string; amount:number; month:string };
export type Recurring = { id:string; title:string; amount:number; category:string; merchant:string; frequency:string; nextDate:string; method:string };
export type FixedExpense = { id:string; title:string; amount:number; category:string; merchant:string; dueDay:number; method:string; plan:'EMI'|'Non-EMI'; months:number|null; startMonth:string; enabled:boolean };
export type FixedPayment = { id:string; fixedExpenseId:string; month:string; amount:number; date:string; expenseId:string };

export const defaults:Category[] = [
  {name:'Food & Dining',color:'#ee9d6b',icon:'◒'}, {name:'Transport',color:'#83a9dc',icon:'↗'},
  {name:'Housing',color:'#9d8bce',icon:'⌂'}, {name:'Shopping',color:'#e78da0',icon:'◇'},
  {name:'Utilities',color:'#ddbd68',icon:'ϟ'}, {name:'Health',color:'#70b59d',icon:'✳'},
  {name:'Entertainment',color:'#75b8c4',icon:'▷'}, {name:'Other',color:'#9a9fa9',icon:'•'}
];
// New installs start without demo transactions, budgets, or recurring items.
export const seedRecords:RecordItem[]=[];
export const seedBudgets:Budget[]=[];
export const seedRecurring:Recurring[]=[];
export const seedFixedExpenses:FixedExpense[]=[];
export const monthLabel=(month:string)=>new Date(`${month}-01T12:00:00`).toLocaleDateString('en-IN',{month:'long',year:'numeric'});
export const currency=(value:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(value);

