const cds = require('@sap/cds')
const { SELECT, UPDATE, where } = require('@sap/cds/lib/ql/cds-ql')
const { results } = require('@sap/cds/lib/utils/cds-utils')
const { format } = require('express/lib/response')

module.exports = class projectservise extends cds.ApplicationService { init() {

  const { EmployeesTableset, TravelRequestset, ExpenseIteamsset } = cds.entities('projectservise')

  this.before (['CREATE', 'UPDATE'], EmployeesTableset, async (req) => {
  debugger;
  if(req.data.TravelRequests[0].startDate > req.data.TravelRequests[0].endDate){
    req.error('Please providea valid date')
  }
   
    console.log('Before CREATE/UPDATE EmployeesTableset', req.data)
  
  })
  this.after ('CREATE', EmployeesTableset, async (employeesTableset, req) => { 

    req.notify ('Record sucessfully created BUDDY')
    console.log('After READ EmployeesTableset', employeesTableset)
  })
  this.before (['CREATE', 'UPDATE'], TravelRequestset, async (req) => {
   
    if(req.data.startDate  > req.data.endDate){
      debugger;
     req.error('Please provide a valid date ') 
    
    }
  console.log('Before CREATE/UPDATE TravelRequestset', req.data)
  })
  this.before (['CREATE', 'UPDATE'], TravelRequestset, async (req) => {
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
    debugger;
    if(req.data.amount <= 0 ){
      req.error('not valid below zero or negative Values ')
    }
    console.log('Before CREATE/UPDATE ExpenseIteamsset', req.data)
  })
  this.after ('READ',ExpenseIteamsset,async (results,req)=>{
  
    const data = Array.isArray(results)?results:[results];
     for(let iteam of data){
      iteam.Totalamount = iteam.prize*iteam.iteams;
      await UPDATE(ExpenseIteamsset).set({Totalamount:iteam.Totalamount}).where({ID:iteam.ID})
     }
      
    
    console.log('After READ ExpenseIteamsset', results);
  })
     this.on('getEmployeesTablemail', async (req)=>{
    const data = await SELECT.one.from(EmployeesTableset).where({ID:req.data.ID})
    return data.email
     }) 
    
     this.on('getprojectHours', async (req)=>{
       const data = await SELECT.one.from(ExpenseIteamsset).columns('Avg(Hours)');
       return data
     })

     
      this.on('promoteemploye',async(req)=>{
      debugger;
        
       const data = await SELECT.one.from(EmployeesTableset).where({ID:req.params[0].ID})
      if(!data){
        return req.error('No data avalible')
      }
       data.salary =parseFloat(data.salary*1.30);
      await UPDATE(EmployeesTableset).set({salary:data.salary}).where({ID:req.params[0].ID})

      const returndata = await SELECT.one.from(EmployeesTableset).where({ID:req.params[0].ID})
      return returndata;
    })





  return super.init()
}}
