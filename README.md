# Adobe Auto-Tag API CLI Tool
## Introduction 
This CLI tool makes PDFs more accessible by setting tags. A connection to the Adobe API is established in order to be able to use Adobe's artificial intelligence.

## Setup CLI Tool
This must be done before it can be used.
You have to install the latest version from nodejs.

Use this command to install all needed packages:
```
npm install
```

Create a file with the name .env and put all credentials from adobe in it.
Example:
```
PDF_SERVICES_CLIENT_ID="XXXXXXXXXXXXXXXXXXXXXXXXX"
PDF_SERVICES_CLIENT_SECRET="XXXXXX-XXXXXXXXXXX_XXXXXXXXX"
PDF_ORGANIZATION_ID="XXXXXXXXXXXXXXXXXXXXXXXXXXX"
```

## How to use
Use this command to use it:
```
node autotag_pdf.js --input "this_file_should_be_tagged.pdf" -- output "./the_result_should_be_placed_in_this_folder"
```
You must set an input flag, otherwise an error message will appear.
The output flag is optional. If it is not set, the files are moved to "./output_autotaggedPDF".



