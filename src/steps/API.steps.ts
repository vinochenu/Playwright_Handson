
import { api_context } from "../Support/Hooks";
import { Given, When, Then } from "@cucumber/cucumber";
import { EmployeeResponse } from "../TypeObjects/GETCall";
import * as fs from 'fs'
import * as path from'path'
import { readFile } from "../Helpers/readJSONfile";
import { writeJSONFile } from "../Helpers/writeJSONfile";


Given ('Verify GET call',async ()=>{
await api_context.get("https://dummy.restapiexample.com/api/v1/employee/1",
      {
    failOnStatusCode: false,
    headers: {
     "content-type": "application/json",
    }
}
)
.then(async response=>{
    const result: EmployeeResponse= await response.json()
    console.log(result.status)
    console.log(result.data.employee_age)
    console.log(result.data.employee_salary)
    console.log(result.message)

})

    // read file using helper function
    const result= await readFile('../resources/GETcallresponse.json')
    console.log(result.data.employee_name)

    

   //write file using helper function
    await writeJSONFile('../resources/Write_GETcallresponse.json',result)
    


})