const cds = require('@sap/cds')
const { UPSERT } = require('@sap/cds/lib/ql/cds-ql')
const { format } = require('express/lib/response')

module.exports = class projectservise extends cds.ApplicationService { init() {

  const { EmployeesTableset, TravelRequestset, ExpenseIteamsset } = cds.entities('projectservise')

  this.before (['CREATE', 'UPDATE'], EmployeesTableset, async (req) => {
    console.log('Before CREATE/UPDATE EmployeesTableset', req.data)
  
  })
  this.after ('READ', EmployeesTableset, async (employeesTableset, req) => { 
    console.log('After READ EmployeesTableset', employeesTableset)
  })
  this.before (['CREATE', 'UPDATE'], TravelRequestset, async (req) => {
   debugger;
    if(req.data.startDate  < req.data.endDate){
      debugger;
     req.error('Please provide a valid date ') 
    }
  console.log('Before CREATE/UPDATE TravelRequestset', req.data)
  })
  this.before (['CREATE', 'UPDATE'], TravelRequestset, async (req) => {
    debugger;
  console.log('Before CREATE/UPDATE TravelRequestset', req.data)
  })
  this.before('DELETE',TravelRequestset,async(req) =>{
    debugger;
    const data = await SELECT.one.from(TravelRequestset).where ({
      ID:req.data.ID
    })
    if(data.ID="Hyderabed"){
      req.error("You cont delete te HYderabed data ")
    }
  
  })
  this.after ('READ', TravelRequestset, async (travelRequestset, req) => {
    console.log('After READ TravelRequestset', travelRequestset)
  })
  this.before (['CREATE', 'UPDATE'], ExpenseIteamsset, async (req) => {
   
    if(req.data.amount <= 0 ){
      req.error('not valid below zero or negative Values ')
    }
    console.log('Before CREATE/UPDATE ExpenseIteamsset', req.data)
  })
  this.after ('READ', ExpenseIteamsset, async (expenseIteamsset, req) => {
    debugger;
    let data =await UPSERT.into("expenseIteamsset").entries({prize:55,
    iteams:30})
        if(req.data.Totalamount = req.data.prize*req.data.iteams)
        req.notify("amount updated succesfully") 
      
    
    console.log('After READ ExpenseIteamsset', expenseIteamsset)
  })


  return super.init()
}}
