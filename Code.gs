// ========================================
// CONFIGURATION
// ========================================
const SPREADSHEET_ID = '1UMkYy4eVt8v5tIjETIwOYAstG1f_WSvJ0q-TO4W2pYI'; // आपकी शीट आईडी
const ROOT_FOLDER_ID = '117pwqkKh8TwdChtwhxuyy1MC93MybPez'; // आपका मेन ड्राइव फोल्डर आईडी

const SHEETS = {
    COURSES: 'Courses',
    STUDENTS: 'Students',
    TEACHERS: 'Teachers'
};

// ========================================
// MAIN ROUTER
// ========================================
function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
      return ContentService.createTextOutput(JSON.stringify({ success: false, error: "Server busy" }))
          .setMimeType(ContentService.MimeType.JSON);
  }

  try {
    const requestData = JSON.parse(e.postData.contents);
    const action = requestData.action;
    const params = requestData.data || {};
    
    let result = { success: false, error: "Unknown action" };

    switch (action) {
        case 'getCourses': result = getCourses(); break;
        case 'registerStudent': result = registerStudent(params); break;
        case 'verifyCertificate': result = verifyCertificate(params); break;
        case 'getStudentDetails': result = getStudentDetails(params); break;
        case 'getTeacherDetails': result = getTeacherDetails(params); break;
    }

    return ContentService.createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
        .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// ========================================
// 1. COURSES
// ========================================
function getCourses() {
    const sheet = getSheet(SHEETS.COURSES);
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const courses = data.slice(1).map(row => {
        let course = {};
        headers.forEach((h, i) => course[h] = row[i]);
        return course;
    });
    return { success: true, data: courses };
}

// ========================================
// 2. REGISTRATION (With Folder Logic & Renaming)
// ========================================
function registerStudent(params) {
    try {
        const sheet = getSheet(SHEETS.STUDENTS);
        
        // 1. Generate Student ID FIRST (Needed for renaming)
        const studentId = generateNextStudentId(sheet);
        const cleanName = params.studentName.replace(/[^a-zA-Z0-9]/g, ''); // Remove spaces/symbols for filename
        
        // 2. Prepare Folder Logic
        // यह चेक करेगा कि आधार/मार्कशीट फोल्डर बने हैं या नहीं, नहीं तो बनाएगा
        const folders = getSetupFolders(); 

        // 3. Upload & Rename Files
        // Format: StudentID_Name_Type
        const aadhaarName = `${studentId}_${cleanName}_Aadhaar`;
        const marksheetName = `${studentId}_${cleanName}_Marksheet`;
        const photoName = `${studentId}_${cleanName}_Photo`;

        const aadhaarUrl = uploadToSpecificFolder(params.aadhaarFile, aadhaarName, params.aadhaarMimeType, folders.aadhaar);
        const marksheetUrl = uploadToSpecificFolder(params.marksheetFile, marksheetName, params.marksheetMimeType, folders.marksheet);
        const photoUrl = uploadToSpecificFolder(params.photoFile, photoName, params.photoMimeType, folders.photo);

        const now = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');
        
        // 4. Save to Sheet
        const row = [
            studentId, params.studentName, params.fatherName, params.motherName,
            params.mobile, params.email, params.dob, params.qualification,
            params.course, params.address, aadhaarUrl, marksheetUrl, photoUrl,
            now, 'Active', 'Pending', '', '' 
        ];

        sheet.appendRow(row);
        SpreadsheetApp.flush();

        return { 
            success: true, 
            data: { studentId: studentId, studentName: params.studentName, course: params.course } 
        };

    } catch (e) {
        return { success: false, error: e.toString() };
    }
}

function generateNextStudentId(sheet) {
    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) return "TFISTU0000001";
    
    const lastId = sheet.getRange(lastRow, 1).getValue().toString();
    if (!lastId.startsWith("TFISTU")) return "TFISTU0000001";

    const numberPart = lastId.replace("TFISTU", "");
    const nextNum = parseInt(numberPart, 10) + 1;
    return `TFISTU${nextNum.toString().padStart(7, '0')}`;
}

// ========================================
// 3. CERTIFICATE VERIFICATION (With Date)
// ========================================
function verifyCertificate(params) {
    const sheet = getSheet(SHEETS.STUDENTS);
    const data = sheet.getDataRange().getValues();
    
    const id = String(params.studentId).trim().toUpperCase();
    const mobile = String(params.mobile).trim();

    for (let i = 1; i < data.length; i++) {
        let sheetId = String(data[i][0]).trim().toUpperCase();
        let sheetMobile = String(data[i][4]).trim();

        if (sheetId === id && sheetMobile === mobile) {
            
            // Col Q (Index 16) = Certificate Link
            const certValue = String(data[i][16]).trim(); 
            
            if (certValue.length > 0 && certValue.toLowerCase() !== 'false' && certValue.toLowerCase() !== 'pending') {
                
                // Col R (Index 17) = Issue Date
                let rawDate = data[i][17]; 
                let dateStr = "N/A";

                if (rawDate) {
                    try {
                        if (rawDate instanceof Date) {
                             dateStr = Utilities.formatDate(rawDate, "Asia/Kolkata", "dd/MM/yyyy");
                        } else {
                            // If user typed manually like "12/05/2025"
                            dateStr = String(rawDate);
                        }
                    } catch (e) { dateStr = String(rawDate); }
                }

                return {
                    success: true,
                    data: {
                        studentId: data[i][0],
                        studentName: data[i][1],
                        course: data[i][8],
                        status: "Certified",
                        issueDate: dateStr, 
                        downloadLink: certValue.startsWith('http') ? certValue : null
                    }
                };
            } else {
                return { success: false, error: "Certificate has not been generated yet." };
            }
        }
    }
    return { success: false, error: "Student details not found or mobile number mismatch." };
}

// ========================================
// 4. OTHER FETCH FUNCTIONS
// ========================================
function getStudentDetails(params) {
    const sheet = getSheet(SHEETS.STUDENTS);
    const data = sheet.getDataRange().getValues();
    const id = String(params.studentId).trim();

    for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]).trim() === id) {
            return {
                success: true,
                data: {
                    studentId: data[i][0],
                    studentName: data[i][1],
                    course: data[i][8],
                    mobile: data[i][4],
                    photoFile: data[i][12],
                    // Column N (Index 13) से डेट ले रहे हैं
                    registrationDate: data[i][13] 
                }
            };
        }
    }
    return { success: false, error: "Student ID not found" };
}

function getTeacherDetails(params) {
    const sheet = getSheet(SHEETS.TEACHERS); // सुनिश्चित करें कि sheet का नाम 'Teachers' ही है
    if (!sheet) return { success: false, error: "Teachers database not found" };

    const data = sheet.getDataRange().getValues();
    const id = String(params.teacherId).trim();

    for (let i = 1; i < data.length; i++) {
        // Teacher ID Check (Column A / Index 0)
        if (String(data[i][0]).trim().toUpperCase() === id.toUpperCase()) {
            return {
                success: true,
                data: {
                    teacherId: data[i][0],
                    name: data[i][1],      // Column B
                    mobile: data[i][2],    // Column C
                    subjects: data[i][4],  // Column E (Subjects)
                    photoFile: data[i][9], // Column J (Photo)
                    
                    // 👇 CRITICAL: यहाँ अपनी शीट का Column चेक करें
                    // अगर Joining Date 'Column F' में है तो यहाँ 5 लिखें
                    // अगर 'Column G' में है तो 6 लिखें
                    joiningDate: data[i][5] 
                }
            };
        }
    }
    return { success: false, error: "Teacher ID not found" };
}

// ========================================
// HELPER FUNCTIONS (Folders & Files)
// ========================================

// 1. Get or Create Sub-Folders inside ROOT
function getSetupFolders() {
    const root = DriveApp.getFolderById(ROOT_FOLDER_ID);
    
    // Sub-folder names
    const names = {
        aadhaar: "Aadhaar Cards",
        marksheet: "Marksheets",
        photo: "Student Photos"
    };
    
    const result = {};
    
    // Check and create folders
    for (const key in names) {
        const folders = root.getFoldersByName(names[key]);
        if (folders.hasNext()) {
            result[key] = folders.next();
        } else {
            result[key] = root.createFolder(names[key]);
        }
    }
    return result; // Returns Folder Objects
}

// 2. Upload to specific folder with Rename
function uploadToSpecificFolder(base64Data, newFileName, mimeType, folderObject) {
    if (!base64Data) return "";
    try {
        const blob = Utilities.newBlob(Utilities.base64Decode(base64Data), mimeType, newFileName);
        const file = folderObject.createFile(blob);
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        return file.getUrl();
    } catch (e) {
        return "Error: " + e.toString();
    }
}

function getSheet(name) {
    return SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(name);
}