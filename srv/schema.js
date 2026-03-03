const cds = require('@sap/cds')

module.exports = class projectservise extends cds.ApplicationService { init() {

  const { EmployeesTableset, TravelRequestset, ExpenseIteamsset } = cds.entities('projectservise')

  this.before (['CREATE', 'UPDATE'], EmployeesTableset, async (req) => {
    debugger;
    console.log('Before CREATE/UPDATE EmployeesTableset', req.data)
  })
  this.after ('READ', EmployeesTableset, async (employeesTableset, req) => {
    console.log('After READ EmployeesTableset', employeesTableset)
  })
  this.before (['CREATE', 'UPDATE'], TravelRequestset, async (req) => {
    console.log('Before CREATE/UPDATE TravelRequestset', req.data)
  })
  this.after ('READ', TravelRequestset, async (travelRequestset, req) => {
    console.log('After READ TravelRequestset', travelRequestset)
  })
  this.before (['CREATE', 'UPDATE'], ExpenseIteamsset, async (req) => {
    console.log('Before CREATE/UPDATE ExpenseIteamsset', req.data)
  })
  this.after ('READ', ExpenseIteamsset, async (expenseIteamsset, req) => {
    console.log('After READ ExpenseIteamsset', expenseIteamsset)
  })


  return super.init()
}}
