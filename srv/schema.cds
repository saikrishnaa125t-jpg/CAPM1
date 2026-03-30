using { projectinfo } from '../db/schema';

service projectservise @(requires: 'authenticated-user'){

    entity EmployeesTableset @(restrict:[
  { grant: ['READ','UPDATE','CREATE'], to: 'AdminRole' },
  {grant: ['READ'], to: 'ManagerRole'},]) @odata.draft.enabled as projection on projectinfo.EmployeesTable actions {
     action promoteemploye() returns EmployeesTableset;
    };

    entity TravelRequestset @(restrict:[
  { grant: ['READ','UPDATE','CREATE'], to: 'AdminRole' },
  {grant: ['READ'], to: 'ManagerRole'},]) as projection on projectinfo.TravelRequest;
    entity Departmentset @(restrict:[
  { grant: ['READ','UPDATE','CREATE'], to: 'AdminRole' },
  {grant: ['READ'], to: 'ManagerRole'},]) as projection on projectinfo.Department;
    entity ExpenseIteamsset @(restrict:[
  { grant: ['READ','UPDATE','CREATE'], to: 'AdminRole' },
  {grant: ['READ'], to: 'ManagerRole'},]) as projection on projectinfo.ExpenseIteams;

    function getEmployeesTablemail(ID:UUID) returns String;
    function getprojectHours() returns Integer;
    
}

