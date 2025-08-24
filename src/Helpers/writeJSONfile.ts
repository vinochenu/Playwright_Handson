import * as path from 'path'
import * as fs from 'fs'
import { EmployeeResponse } from '../TypeObjects/GETCall'

const writeJSONFile=async function  writeJSONfile(write_filepath: string, data: any){

const filepath=await path.join(__dirname,write_filepath )
const Json_data=await JSON.stringify(data)
  const writefile=await fs.writeFileSync(filepath,Json_data,'utf-8')
  return await writefile ;

}

export{writeJSONFile}