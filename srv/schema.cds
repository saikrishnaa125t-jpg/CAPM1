using { projectinfo } from '../db/schema';

service projectservise {

    entity EmployeesTableset as projection on projectinfo.EmployeesTable;
    entity TravelRequestset as projection on projectinfo.TravelRequest;
    entity ExpenseIteamsset as projection on projectinfo.ExpenseIteams;

    function getEmployeesTablemail(ID:UUID) returns String;
    function getprojectHours() returns Integer;
}