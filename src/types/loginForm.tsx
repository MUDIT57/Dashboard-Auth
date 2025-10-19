export interface Field{
    name:string,
    value:string,
    required:boolean,
    errorCheck?:boolean,
    placeholder:string,
    errorMessage?:string
}

export interface Form{
    [key:string]:Field
}