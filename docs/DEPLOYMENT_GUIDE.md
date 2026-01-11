# 🚀 Techily Fly Institute - Complete Deployment Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Google Setup](#google-setup)
3. [Apps Script Deployment](#apps-script-deployment)
4. [Website Deployment](#website-deployment)
5. [Testing & Verification](#testing--verification)
6. [Maintenance Guide](#maintenance-guide)

---

## 🔑 Prerequisites

Before starting, ensure you have:
- ✅ Google Account (Gmail)
- ✅ Basic understanding of Google Sheets
- ✅ Text editor (VS Code, Notepad++, etc.)
- ✅ Web browser (Chrome recommended)
- ✅ All project files ready

---

## 📊 Google Setup

### Step 1: Create Google Sheets Database

1. **Go to Google Sheets**
   - Visit: https://sheets.google.com
   - Click "Blank spreadsheet"

2. **Name the Spreadsheet**
   - Title: `Techily Fly Institute Database`
   - Example URL: `https://docs.google.com/spreadsheets/d/YOUR_SPREADSHEET_ID/edit`

3. **Get Spreadsheet ID**
   - Look at the URL between `/d/` and `/edit`
   - Example: `1A2B3C4D5E6F7G8H9I0J...`
   - **Save this ID** - you'll need it later

### Step 2: Create Google Drive Folder

1. **Go to Google Drive**
   - Visit: https://drive.google.com
   - Click "New" > "Folder"

2. **Name the Folder**
   - Name: `Techily Fly Institute Files`

3. **Get Folder ID**
   - Open the folder
   - Look at the URL after `/folders/`
   - Example: `1A2B3C4D5E6F7G8H9I0J...`
   - **Save this ID** - you'll need it later

### Step 3: Setup Google Sheets Structure

**IMPORTANT:** Run the `setupSheets()` function first (see Apps Script Deployment section)

The following sheets will be created automatically:

#### A. Courses Sheet
Columns:
- `name` - Course code (BCC, DCA, etc.)
- `fullName` - Full course name
- `description` - Course description
- `duration` - Duration number
- `durationUnit` - Months/Weeks
- `price` - Price in rupees
- `priceUnit` - Per Month/Per Course
- `image` - Image URL from Drive
- `lessons` - Comma-separated lessons
- `projects` - Comma-separated projects
- `quizzes` - Number of quizzes
- `featured` - TRUE/FALSE
- `active` - TRUE/FALSE

#### B. Students Sheet
Columns:
- `studentId` - Auto-generated ID
- `studentName` - Student's full name
- `fatherName` - Father's name
- `motherName` - Mother's name
- `mobile` - Mobile number
- `email` - Email address
- `dob` - Date of birth
- `qualification` - Latest qualification
- `course` - Selected course
- `address` - Full address
- `aadhaarFile` - Aadhaar file URL
- `marksheetFile` - Marksheet file URL
- `photoFile` - Photo file URL
- `registrationDate` - Registration timestamp
- `status` - Active/Inactive
- `validTill` - Validity date
- `paymentStatus` - Pending/Paid
- `certificateIssued` - TRUE/FALSE
- `certificateIssueDate` - Certificate issue date

#### C. Certificates Sheet
Columns:
- `certificateId` - Certificate ID
- `studentId` - Student ID
- `studentName` - Student name
- `course` - Course name
- `issueDate` - Issue date
- `status` - Issued/Revoked

#### D. Teachers Sheet
Columns:
- `teacherId` - Teacher ID
- `teacherName` - Teacher name
- `mobile` - Mobile number
- `email` - Email address
- `subjects` - Subjects taught
- `qualification` - Qualification
- `experience` - Years of experience
- `joiningDate` - Joining date
- `status` - Active/Inactive
- `photoFile` - Photo file URL

---

## 💻 Apps Script Deployment

### Step 1: Open Apps Script Editor

1. **In your Google Sheet**
   - Click: `Extensions` > `Apps Script`

2. **Create New Script**
   - Delete any default code
   - Copy the entire `Code.gs` file content
   - Paste it into the editor

### Step 2: Update Configuration

Find these lines at the top of `Code.gs`:

```javascript
const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';
const DRIVE_FOLDER_ID = 'YOUR_DRIVE_FOLDER_ID_HERE';
```

Replace with your actual IDs:

```javascript
const SPREADSHEET_ID = '1A2B3C4D5E6F7G8H9I0J...'; // Your Sheet ID
const DRIVE_FOLDER_ID = '1A2B3C4D5E6F7G8H9I0J...'; // Your Folder ID
```

### Step 3: Setup Sheets

1. **Save the Script**
   - Click the floppy disk icon (Save)
   - Name the project: `TechilyFlyAPI`

2. **Run Setup Function**
   - Select function: `setupSheets`
   - Click `Run`
   - Grant permissions when prompted
   - Click `Review Permissions`
   - Select your Google account
   - Click `Advanced` > `Go to TechilyFlyAPI (unsafe)`
   - Click `Allow`

3. **Verify Sheets Created**
   - Go back to your Google Sheet
   - You should see 4 new tabs:
     - Courses
     - Students
     - Certificates
     - Teachers

### Step 4: Add Course Images to Drive

1. **Upload Course Images**
   - Open your Drive folder
   - Upload course images (recommended: 400x300px)
   - Name them clearly: `bcc.jpg`, `dca.jpg`, etc.

2. **Get Image URLs**
   - Right-click on image > `Get link`
   - Change permission to "Anyone with the link"
   - Copy the URL
   - Paste into the `image` column in Courses sheet

3. **Alternative: Use External Images**
   - You can use Unsplash, Pexels, or other free image sources
   - Copy the direct image URL
   - Paste into the `image` column

### Step 5: Deploy as Web App

1. **Start Deployment**
   - Click: `Deploy` > `New deployment`

2. **Configure Deployment**
   - Click the gear icon (Select type)
   - Choose: `Web app`

3. **Fill Details**
   - Description: `Techily Fly Institute API v1.0`
   - Execute as: `Me` (your email)
   - Who has access: `Anyone`
   
4. **Deploy**
   - Click `Deploy`
   - Wait for deployment to complete
   - **Copy the Web App URL** - this is CRITICAL!
   
   Example URL: `https://script.google.com/macros/s/AKfycbz.../exec`

5. **Authorize**
   - If prompted, grant permissions again
   - Same process as Step 3

---

## 🌐 Website Deployment

### Step 1: Update Frontend Configuration

Open `script.js` and update the API URL:

```javascript
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz.../exec'; // Your deployed URL
```

**IMPORTANT:** Keep the URL exactly as copied - don't add or remove anything.

### Step 2: Choose Deployment Method

#### Option A: GitHub Pages (Recommended for Free Hosting)

1. **Create GitHub Repository**
   - Go to https://github.com
   - Create a new repository: `techily-fly-institute`
   - Upload files: `index.html` and `script.js`

2. **Enable GitHub Pages**
   - Go to repository `Settings` > `Pages`
   - Source: `Deploy from a branch`
   - Branch: `main` / `root`
   - Click `Save`

3. **Get Your URL**
   - Wait 1-2 minutes
   - Your site will be at: `https://yourusername.github.io/techily-fly-institute`

#### Option B: Netlify (Easiest)

1. **Sign Up**
   - Go to https://netlify.com
   - Sign up for free account

2. **Deploy**
   - Drag and drop the folder containing `index.html` and `script.js`
   - Wait for deployment
   - Get your URL: `https://random-name.netlify.app`

#### Option C: Vercel

1. **Sign Up**
   - Go to https://vercel.com
   - Sign up for free account

2. **Deploy**
   - Import your repository or drag & drop files
   - Deploy automatically
   - Get your URL: `https://your-project.vercel.app`

#### Option D: Google Cloud Storage

1. **Create Bucket**
   - Go to Google Cloud Console
   - Create Storage bucket
   - Enable website hosting

2. **Upload Files**
   - Upload `index.html` and `script.js`
   - Set permissions to public read

3. **Get URL**
   - Your site will be at: `https://storage.googleapis.com/your-bucket-name/`

### Step 3: Test the Website

1. **Open Your Deployed Website**
   - Visit your deployment URL
   - Check if all sections load correctly

2. **Test Course Loading**
   - Go to Courses section
   - Verify courses are displayed
   - Click "View Details" on a course

3. **Test Registration**
   - Go to Registration section
   - Fill out the form
   - Submit and check for success message

4. **Test Verification**
   - Go to Certificate Verification
   - Enter a Student ID (use one from Google Sheets)
   - Test with correct and incorrect data

5. **Test ID Card**
   - Go to ID Cards section
   - Enter a Student ID
   - Verify ID card generation

---

## ✅ Testing & Verification

### Test Checklist

#### Frontend Tests
- [ ] All sections load correctly
- [ ] Navigation works smoothly
- [ ] Mobile menu functions
- [ ] Course cards display properly
- [ ] Course modal opens/closes
- [ ] Form validation works
- [ ] Responsive design on mobile/tablet
- [ ] Animations play correctly

#### Backend Tests
- [ ] Courses load from Google Sheets
- [ ] Registration saves to Sheets
- [ ] Student ID is generated correctly
- [ ] File uploads work (if implemented)
- [ ] Certificate verification functions
- [ ] Student verification functions
- [ ] ID card data is fetched

#### Integration Tests
- [ ] Form submission connects to API
- [ ] Data appears in Google Sheets
- [ ] Verification returns correct results
- [ ] Error messages display properly
- [ ] Loading animations show/hide

### Common Issues & Solutions

#### Issue: Courses not loading
**Solution:**
- Check Google Sheets Courses tab has data
- Verify SPREADSHEET_ID is correct
- Check Apps Script is deployed
- Check browser console for errors

#### Issue: Registration form not submitting
**Solution:**
- Verify SCRIPT_URL in script.js is correct
- Check Apps Script Web App is deployed
- Ensure "Anyone has access" is set
- Check browser console for CORS errors

#### Issue: Certificate verification fails
**Solution:**
- Ensure student exists in Students sheet
- Check studentId and mobile match exactly
- Verify certificateIssued is TRUE

#### Issue: Images not displaying
**Solution:**
- Check image URLs are correct
- Ensure images are publicly accessible
- For Drive images, set sharing to "Anyone with link"
- Try using external image URLs

---

## 📝 Maintenance Guide

### How to Add New Courses

1. **Open Google Sheets**
   - Go to the Courses sheet
   - Add a new row at the bottom

2. **Fill Course Details**
   - name: Course code (e.g., PYTHON)
   - fullName: Full course name
   - description: Course description
   - duration: Duration in months
   - durationUnit: Months
   - price: Course fee
   - priceUnit: Per Month
   - image: Image URL
   - lessons: Comma-separated (e.g., "Lesson 1,Lesson 2,Lesson 3")
   - projects: Comma-separated projects
   - quizzes: Number of quizzes
   - featured: TRUE or FALSE
   - active: TRUE or FALSE

3. **Add Course Image**
   - Upload image to Google Drive folder
   - Get shareable link
   - Paste link in image column

4. **Test**
   - Refresh website
   - New course should appear automatically

### How to Issue Certificates

1. **Open Google Sheets**
   - Go to Students sheet
   - Find the student

2. **Update Status**
   - Set `certificateIssued` to TRUE
   - Set `certificateIssueDate` to current date

3. **Or Use Apps Script**
   - Run `generateCertificate()` function
   - Pass studentId as parameter

4. **Verify**
   - Go to website verification
   - Enter student details
   - Certificate should show as verified

### How to Update Institute Information

#### Update Contact Details
- Edit in `index.html`:
  - Search for contact section
  - Update phone, email, address
  - Update Google Maps embed URL

#### Update Director Info
- Edit in `index.html`:
  - Find Director section
  - Update name and message
  - Update director photo URL

#### Add Teacher ID Cards
1. Add teacher data to Teachers sheet
2. Upload teacher photo to Drive
3. Add photo URL to sheet
4. Teacher ID card will appear in ID Cards section

### How to Monitor Registrations

#### Check New Registrations
- Open Google Sheets
- Go to Students sheet
- Sort by `registrationDate` (newest first)
- Review new registrations

#### Update Payment Status
- Find student in Students sheet
- Update `paymentStatus` to "Paid"
- Add payment date if needed

#### Student Status Management
- Active: Student is currently enrolled
- Inactive: Student left or completed
- Update `status` column accordingly

### Backup & Restore

#### Backup Google Sheets
1. Go to File > Download
2. Choose format (Excel, PDF, etc.)
3. Save backup locally

#### Backup Google Drive Files
1. Select all files in folder
2. Right-click > Download
3. Save backup locally

#### Backup Apps Script
1. In Apps Script editor
2. File > Download
3. Save .gs file locally

### Security Best Practices

1. **Regularly Review Permissions**
   - Check who has access to Google Sheets
   - Review shared Drive files
   - Audit Apps Script deployments

2. **Monitor Registrations**
   - Check for suspicious registrations
   - Validate student information
   - Contact students for verification

3. **Keep Data Secure**
   - Don't share Sheet IDs publicly
   - Use unique Student IDs
   - Protect sensitive information

4. **Update Regularly**
   - Keep course content current
   - Update institute information
   - Test all features periodically

---

## 📞 Support & Resources

### Useful Links
- Google Sheets: https://sheets.google.com
- Google Drive: https://drive.google.com
- Google Apps Script: https://script.google.com
- Tailwind CSS: https://tailwindcss.com

### Getting Help
- Check browser console for errors
- Review Google Sheets for data issues
- Test Apps Script functions individually
- Check deployment settings

### Troubleshooting Commands

#### Check Apps Script Logs
1. Open Apps Script editor
2. Click `Executions` on left sidebar
3. View recent function executions
4. Check for errors

#### Test API Endpoints
Use browser console or Postman:
```javascript
// Test getCourses
fetch('YOUR_SCRIPT_URL', {
    method: 'POST',
    body: JSON.stringify({ action: 'getCourses' })
})
```

---

## 🎉 Congratulations!

Your Techily Fly Institute website is now live! 

**Next Steps:**
1. Share the website URL with students
2. Start accepting registrations
3. Monitor and manage student data
4. Issue certificates as students complete courses
5. Regularly update course content

**Remember:** All data is stored in Google Sheets, making it easy to manage and maintain.

---

**Last Updated:** 2024
**Version:** 1.0
**Author:** SuperNinja AI