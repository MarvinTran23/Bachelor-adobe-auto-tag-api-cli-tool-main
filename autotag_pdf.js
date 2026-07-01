const fs = require('fs');
require('dotenv').config();
const PDFServicesSdk = require('@adobe/pdfservices-node-sdk');

// const INPUT_PDF = './Adobe_Accessibility_Auto_Tag_API_Sample.pdf';
const OUTPUT_PATH = './output_autotaggedPDF';
let output_value = "";

// get user input pdf file
const input_index = process.argv.indexOf('--input');
let input_value;
if(input_index > -1){
    input_value = process.argv[input_index + 1];
} else {
    console.log("missing input pdf!");
    process.exit(1);
}

// get user output destination for tagged pdf file
const output_index = process.argv.indexOf('--output');
if(output_index > -1){
    output_value = process.argv[output_index + 1] + "/";
} else {
    output_value = OUTPUT_PATH + "/";
}

console.log("User input:");
console.log("_______________________________________");
console.log(`Input value: ${input_value}`);
console.log(`Output value: ${output_value}`);
console.log("_______________________________________");

const TAGGED_PDF = output_value + input_value + "-tagged-pdf.pdf";
const TAGGING_REPORT = output_value + input_value + "-tagging-report.xlsx";

const credentials = PDFServicesSdk.Credentials
    .servicePrincipalCredentialsBuilder()
    .withClientId(process.env.PDF_SERVICES_CLIENT_ID)
    .withClientSecret(process.env.PDF_SERVICES_CLIENT_SECRET)
    .build();

// Create an ExecutionContext using credentials
const executionContext = PDFServicesSdk.ExecutionContext.create(credentials);

// Create a new operation instance.
const autotagPDFOperation = PDFServicesSdk.AutotagPDF.Operation.createNew(),
    input = PDFServicesSdk.FileRef.createFromLocalFile(input_value);

// Build autotagPDF options
const autotagPDFOptions = new PDFServicesSdk.AutotagPDF.options.AutotagPDFOptions.Builder()
    .shiftHeadings()
    .generateReport()
    .build();
autotagPDFOperation.setInput(input);
autotagPDFOperation.setOptions(autotagPDFOptions);

// Execute the operation
autotagPDFOperation.execute(executionContext)
    .then(result => {
        if(fs.existsSync(TAGGED_PDF)){
            fs.unlinkSync(TAGGED_PDF);
            fs.unlinkSync(TAGGING_REPORT);

        } 

        result.taggedPDF.saveAsFile(TAGGED_PDF);
        result.report.saveAsFile(TAGGING_REPORT);
    })
    .then(() => {
        console.log('Successfully tagged information in PDF.');
    })
    .catch(err => console.log(err));
