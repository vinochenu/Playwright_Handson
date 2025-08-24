

import * as fs from 'fs'
import * as path from 'path'
import { EmployeeResponse } from '../TypeObjects/GETCall'

 const readFile = async function readJSONfile(filepath: string){

    const file_path=await path.join(__dirname,filepath)
    const readfile= await JSON.parse(fs.readFileSync(file_path,'utf-8'))
     return await readfile as EmployeeResponse
}

export {readFile}