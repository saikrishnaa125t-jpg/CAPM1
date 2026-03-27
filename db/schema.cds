Namespace projectinfo;

using { cuid } from '@sap/cds/common';

type Teja:String(40);
@assert.unique:
{
EmployeeID:[EmployeeID]
}
entity EmployeesTable:cuid{
    //ID:UUID;
    EmployeeID:String(60) @title : '{i18n>EmployeeID}';
    name:String(60)@mandatory @title : '{i18n>name}';
    email:String(70)@assert.format:'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$' @assert.format.message :'Kinldy Provide Correct format of email' @title : '{i18n>email}';
    Department: Association to  Department @mandatory @title : '{i18n>Department}';
    manager:String(60) @title : '{i18n>manager}';
    salary:Integer;
  TravelRequests: Composition of   many TravelRequest on TravelRequests.EmployeesTable=$self;
}
entity TravelRequest:cuid{
    //ID:UUID;
    EmployeesTable: Association to one EmployeesTable;
    name:String(50);
    requestNO:String(50) @title : '{i18n>requestNO}';
    travelFrom:String(50)@mandatory @title : '{i18n>travelFrom}';
    travelTo:String(50)@mandatory @title : '{i18n>travelTo}';
    startDate:Date @mandatory @title : '{i18n>startDate}';
    endDate:Date @mandatory @title : '{i18n>endDate}';
    ExpenseIteamss: Composition of  many ExpenseIteams on ExpenseIteamss.TravelRequest=$self;
}


entity ExpenseIteams:cuid {
    TravelRequest:Association to TravelRequest;
    expenseType:String(100) @title :'{i18n>expenseType}';
    expenseDate:Date @mandatory  @title : '{i18n>expenseDate}';
     Hours:Integer;
    prize:Integer;
    iteams:Integer;
    Totalamount:Decimal(13,2);
 
}
 entity  Department{

    key code:String(30) enum {
        
    Hyderabed ='Hyderabed';
    SAPSeniourconsultent ='SAP Seniour consultent';
    SAPBTPCAPM ='SAPBTPCAPM'

    }
  Name:String(40);
  Description:String(39)
 }