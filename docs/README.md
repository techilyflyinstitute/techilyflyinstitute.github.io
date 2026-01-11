# 🚀 Techily Fly Institute - Complete Website System

A fully dynamic, production-ready single-page institute website with Google Apps Script backend.

## 🌟 Features

- ✅ **Dynamic Course Management** - All courses fetched from Google Sheets
- ✅ **Student Registration** - Complete registration form with file uploads
- ✅ **Certificate Verification** - Verify certificates by Student ID & Mobile
- ✅ **Student Verification** - Check student enrollment status
- ✅ **ID Card Generation** - Generate and print ID cards dynamically
- ✅ **Responsive Design** - Mobile-first, works on all devices
- ✅ **Modern UI** - Clean, professional design with Tailwind CSS
- ✅ **Zero Cost** - Uses only FREE Google services
- ✅ **Easy Management** - All data in Google Sheets

## 📋 Prerequisites

- Google Account (Gmail)
- Basic knowledge of Google Sheets
- Text editor
- Web browser (Chrome recommended)

## 🚀 Quick Start (5 Minutes)

### Step 1: Create Google Sheet
1. Go to https://sheets.google.com
2. Create new sheet: "Techily Fly Institute Database"
3. Copy the Spreadsheet ID from URL

### Step 2: Create Drive Folder
1. Go to https://drive.google.com
2. Create folder: "Techily Fly Institute Files"
3. Copy the Folder ID from URL

### Step 3: Setup Apps Script
1. In your Google Sheet, go to Extensions > Apps Script
2. Paste the code from `Code.gs`
3. Replace `YOUR_SPREADSHEET_ID_HERE` and `YOUR_DRIVE_FOLDER_ID_HERE`
4. Save and run `setupSheets()` function
5. Grant permissions when prompted

### Step 4: Deploy API
1. Click Deploy > New deployment
2. Select type: Web app
3. Who has access: Anyone
4. Click Deploy and copy the Web App URL

### Step 5: Deploy Website
1. Open `script.js`
2. Replace `YOUR_APPS_SCRIPT_WEB_APP_URL_HERE` with your deployed URL
3. Upload `index.html` and `script.js` to GitHub Pages / Netlify / Vercel
4. Your website is live! 🎉

## 📁 Project Structure

```
techily-fly-institute/
├── index.html              # Main HTML file (single page website)
├── script.js               # Frontend JavaScript
├── Code.gs                 # Google Apps Script backend
├── DEPLOYMENT_GUIDE.md     # Detailed deployment instructions
└── README.md               # This file
```

## 🎨 Customization

### Update Institute Information
Edit in `index.html`:
- Institute name and logo
- Contact details
- Director message
- Address and map

### Add/Update Courses
Edit in Google Sheets (Courses tab):
- Add new course rows
- Update existing course details
- Add course images (shareable Drive links)

### Update Institute Details
Edit in `index.html`:
- Phone: Search for "+91 8825164657"
- Email: Search for "techilyfly@gmail.com"
- Address: Search for "22 Mile Chowk"

## 🔧 Configuration

### Google Sheets Structure

#### Courses Sheet
```
name | fullName | description | duration | durationUnit | price | priceUnit | image | lessons | projects | quizzes | featured | active
```

#### Students Sheet
```
studentId | studentName | fatherName | motherName | mobile | email | dob | qualification | course | address | aadhaarFile | marksheetFile | photoFile | registrationDate | status | validTill | paymentStatus | certificateIssued | certificateIssueDate
```

#### Certificates Sheet
```
certificateId | studentId | studentName | course | issueDate | status
```

#### Teachers Sheet
```
teacherId | teacherName | mobile | email | subjects | qualification | experience | joiningDate | status | photoFile
```

## 📱 API Endpoints

All endpoints use POST method to the deployed Apps Script URL.

### Get Courses
```javascript
{
  "action": "getCourses"
}
```

### Register Student
```javascript
{
  "action": "registerStudent",
  "data": {
    "studentName": "John Doe",
    "fatherName": "Father Name",
    "motherName": "Mother Name",
    "mobile": "8825164657",
    "email": "john@example.com",
    "dob": "2000-01-01",
    "qualification": "12th",
    "course": "DCA",
    "address": "Full Address",
    "aadhaarFile": "file_url",
    "marksheetFile": "file_url",
    "photoFile": "file_url"
  }
}
```

### Verify Certificate
```javascript
{
  "action": "verifyCertificate",
  "data": {
    "studentId": "TFI2024DCA001",
    "mobile": "8825164657"
  }
}
```

### Verify Student
```javascript
{
  "action": "verifyStudent",
  "data": {
    "studentId": "TFI2024DCA001"
  }
}
```

### Get Student Details
```javascript
{
  "action": "getStudentDetails",
  "data": {
    "studentId": "TFI2024DCA001"
  }
}
```

## 🎯 Key Features Explained

### 1. Dynamic Course System
- All courses are loaded from Google Sheets
- Course details include: duration, price, lessons, projects
- Featured courses shown in preview section
- Modal popup for detailed course information

### 2. Student Registration
- Complete registration form with validation
- Automatic Student ID generation
- File upload support (Aadhaar, Marksheet, Photo)
- Data saved to Google Sheets automatically

### 3. Certificate Verification
- Two-factor verification (ID + Mobile)
- Shows certificate details if valid
- Clear error messages for invalid data
- Status tracking (Completed/In Progress)

### 4. ID Card Generation
- Dynamic ID card with student details
- Print-friendly layout
- QR code support (can be added)
- Professional design matching institute theme

### 5. Islamic Quotes Section
- Quran verses with references
- Hadith quotes with sources
- Respectful and clean design

## 🌐 Deployment Options

### Option 1: GitHub Pages (Free)
- Create repository on GitHub
- Upload files
- Enable Pages in settings
- URL: `https://username.github.io/repo-name`

### Option 2: Netlify (Free)
- Drag and drop files to netlify.com
- Instant deployment
- Custom domain support
- URL: `https://random-name.netlify.app`

### Option 3: Vercel (Free)
- Connect GitHub repository
- Automatic deployment on push
- URL: `https://project-name.vercel.app`

### Option 4: Google Cloud Storage (Paid)
- Upload files to Cloud Storage
- Enable website hosting
- Custom domain support

## 📊 Dashboard & Management

### View Registrations
- Open Google Sheets > Students tab
- Sort by registration date
- Review new registrations

### Update Course Data
- Open Google Sheets > Courses tab
- Add/edit/delete courses
- Changes reflect on website immediately

### Issue Certificates
- Open Google Sheets > Students tab
- Set `certificateIssued` to TRUE
- Add `certificateIssueDate`
- Student can now verify certificate

### Manage Students
- Update student status (Active/Inactive)
- Track payment status
- Monitor enrollment dates

## 🔐 Security

- All data stored in Google Sheets (encrypted)
- No sensitive data in frontend code
- Student IDs are unique and generated
- Certificate verification requires two factors
- Google Apps Script handles all data operations

## 📱 Mobile Optimization

- Responsive design for all screen sizes
- Mobile-friendly navigation (hamburger menu)
- Touch-friendly buttons and forms
- Optimized images and fast loading
- Works offline (cached resources)

## 🎨 Design Features

- **Color Palette**: Cyber Purple (#8A2BE2), Electric Blue (#00BFFF)
- **Fonts**: Poppins (headings), Roboto (body), Noto Sans Devanagari (Hindi)
- **Animations**: Smooth scroll, hover effects, fade-in sections
- **UI Elements**: Rounded cards, gradients, shadows
- **Accessibility**: High contrast, readable fonts

## 🛠️ Maintenance

### Daily Tasks
- Check new registrations in Google Sheets
- Respond to student inquiries
- Monitor website performance

### Weekly Tasks
- Update course content if needed
- Backup Google Sheets data
- Review student progress

### Monthly Tasks
- Update institute information
- Add new courses if required
- Review and optimize performance

### Quarterly Tasks
- Full backup of all data
- Security audit
- Feature updates and improvements

## 📞 Support

For detailed deployment instructions, see: `DEPLOYMENT_GUIDE.md`

### Common Issues

**Courses not loading?**
- Check Google Sheets Courses tab has data
- Verify SPREADSHEET_ID in Code.gs
- Check Apps Script is deployed

**Registration not working?**
- Verify SCRIPT_URL in script.js
- Check Web App is deployed with "Anyone" access
- Check browser console for errors

**Images not showing?**
- Verify image URLs are correct
- Check images are publicly accessible
- For Drive images, set sharing to "Anyone with link"

## 📄 License

This project is created for Techily Fly Institute. All rights reserved.

## 👥 Team

- **Director**: AbdurRahman Ibn Ghufran
- **Developer**: SuperNinja AI
- **Year**: 2024

## 🎉 Acknowledgments

- Google Apps Script
- Tailwind CSS
- Font Awesome
- Google Fonts
- Unsplash (for demo images)

---

**Ready to launch your institute website? Follow the Quick Start guide above!**

For questions or support, contact: techilyfly@gmail.com | +91 8825164657