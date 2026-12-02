import {strToU8,zipSync} from 'fflate';

export type ExpenseExportRow={Date:string;'Amount (INR)':number;Category:string;'Merchant / Place':string;'Payment Method':string;Description:string};
const xmlEscape=(value:string)=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
const columnName=(number:number)=>{let name='';for(;number;number=Math.floor((number-1)/26))name=String.fromCharCode(65+(number-1)%26)+name;return name};
const cell=(ref:string,value:string|number)=>typeof value==='number'?`<c r="${ref}"><v>${Number.isFinite(value)?value:0}</v></c>`:`<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${xmlEscape(value)}</t></is></c>`;

export function createExpenseWorkbook(rows:ExpenseExportRow[]):Uint8Array{
  const headers: (keyof ExpenseExportRow)[]=['Date','Amount (INR)','Category','Merchant / Place','Payment Method','Description'];
  const sheetRows=[headers.map(String),...rows.map(row=>headers.map(key=>row[key]??''))].map((values,index)=>`<row r="${index+1}">${values.map((value,column)=>cell(`${columnName(column+1)}${index+1}`,value)).join('')}</row>`).join('');
  const entries:Record<string,Uint8Array>={
    '[Content_Types].xml':strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'),
    '_rels/.rels':strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'),
    'xl/workbook.xml':strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Expenses" sheetId="1" r:id="rId1"/></sheets></workbook>'),
    'xl/_rels/workbook.xml.rels':strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>'),
    'xl/worksheets/sheet1.xml':strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetFormatPr defaultRowHeight="18"/><sheetData>${sheetRows}</sheetData></worksheet>`)
  };
  return zipSync(entries,{level:6});
}

export function downloadExpenseWorkbook(rows:ExpenseExportRow[],filename:string):void{
  const data=createExpenseWorkbook(rows),blob=new Blob([data],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),url=URL.createObjectURL(blob),anchor=document.createElement('a');
  anchor.href=url;anchor.download=filename;anchor.click();URL.revokeObjectURL(url);
}
