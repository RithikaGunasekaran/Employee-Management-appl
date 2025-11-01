export interface IRole {
    roleId: number,
    role: string,
}

export interface APIResponseModel{
    message: string,
    result: boolean,
    data: any,
}
export interface IDesignation {
    designationId: number,
    designation: string,

}

export interface Employee{
    empName: string,
  empId: string, //string
  empCode: string,
  empEmailId: string,
  designationId: string,
  designation: string,
  role: string,
}

export interface ClientProj {
  empName: string,
  empId: number,
  empCode: string,
  empEmailId: string,
  empDesignation: string,
  projectName: string,
  startDate: Date,      // ISO date string
  expectedEndDate: Date,    // ISO date string
  clientName: string,
  clientProjectId: number,
}