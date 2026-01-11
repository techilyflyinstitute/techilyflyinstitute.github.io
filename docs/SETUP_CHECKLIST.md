# ✅ Techily Fly Institute - Setup Checklist

Use this checklist to ensure everything is set up correctly before launching.

## 📋 Pre-Setup Checklist

- [ ] Have Google Account ready
- [ ] Have all institute information (address, phone, email)
- [ ] Have course list ready
- [ ] Have course descriptions written
- [ ] Have course images prepared (optional, can use defaults)
- [ ] Have director photo ready (optional)

---

## 📊 Google Sheets Setup

- [ ] Created Google Sheet named "Techily Fly Institute Database"
- [ ] Copied Spreadsheet ID from URL
- [ ] Created Google Drive folder named "Techily Fly Institute Files"
- [ ] Copied Folder ID from URL

---

## 💻 Apps Script Setup

- [ ] Opened Apps Script editor from Google Sheet
- [ ] Pasted Code.gs content
- [ ] Updated SPREADSHEET_ID in Code.gs
- [ ] Updated DRIVE_FOLDER_ID in Code.gs
- [ ] Saved the script (Ctrl+S or Cmd+S)
- [ ] Ran setupSheets() function
- [ ] Granted permissions to the script
- [ ] Verified 4 sheets were created:
  - [ ] Courses
  - [ ] Students
  - [ ] Certificates
  - [ ] Teachers

---

## 📚 Course Data Setup

- [ ] Added all courses to Courses sheet
- [ ] Added course descriptions
- [ ] Set course prices
- [ ] Set course durations
- [ ] Added course lessons list
- [ ] Added course projects list
- [ ] Set number of quizzes
- [ ] Marked featured courses (TRUE)
- [ ] Set active status (TRUE)
- [ ] Added course images (optional):
  - [ ] Uploaded images to Google Drive folder
  - [ ] Got shareable links
  - [ ] Pasted links in image column
  - [ ] Set sharing to "Anyone with link"

---

## 🚀 Apps Script Deployment

- [ ] Clicked Deploy > New deployment
- [ ] Selected type: Web app
- [ ] Added description: "Techily Fly Institute API v1.0"
- [ ] Set Execute as: Me
- [ ] Set Who has access: Anyone
- [ ] Clicked Deploy
- [ ] Waited for deployment to complete
- [ ] **Copied the Web App URL** (CRITICAL!)

---

## 🌐 Website Frontend Setup

- [ ] Opened script.js file
- [ ] Replaced YOUR_APPS_SCRIPT_WEB_APP_URL_HERE with deployed URL
- [ ] Saved script.js
- [ ] Reviewed index.html for customization:
  - [ ] Updated institute name (if needed)
  - [ ] Updated contact phone number
  - [ ] Updated email address
  - [ ] Updated address
  - [ ] Updated director photo URL
  - [ ] Updated Google Maps embed URL
  - [ ] Updated social media links

---

## 📦 Website Deployment

Choose ONE deployment method:

### Option A: GitHub Pages
- [ ] Created GitHub account
- [ ] Created new repository: techily-fly-institute
- [ ] Uploaded index.html
- [ ] Uploaded script.js
- [ ] Went to Settings > Pages
- [ ] Enabled GitHub Pages
- [ ] Selected branch: main/root
- [ ] Saved settings
- [ ] Waited 1-2 minutes
- [ ] Copied GitHub Pages URL

### Option B: Netlify
- [ ] Created Netlify account
- [ ] Dragged and dropped folder with files
- [ ] Waited for deployment
- [ ] Copied Netlify URL

### Option C: Vercel
- [ ] Created Vercel account
- [ ] Imported repository or uploaded files
- [ ] Waited for deployment
- [ ] Copied Vercel URL

---

## ✅ Testing Phase

### Frontend Tests
- [ ] Opened deployed website URL
- [ ] Checked all sections load:
  - [ ] Hero section
  - [ ] About section
  - [ ] Course preview
  - [ ] Why join us
  - [ ] Director message
  - [ ] Islamic quotes
  - [ ] All courses
  - [ ] Registration form
  - [ ] Certificate verification
  - [ ] Student verification
  - [ ] ID cards
  - [ ] Contact section
  - [ ] Footer

### Navigation Tests
- [ ] Tested desktop navigation menu
- [ ] Tested mobile hamburger menu
- [ ] Tested smooth scroll to sections
- [ ] Tested all menu links

### Course Tests
- [ ] Courses are displaying in preview section
- [ ] Courses are displaying in full courses section
- [ ] Course images are loading
- [ ] Clicked "View Details" button
- [ ] Course modal opens correctly
- [ ] Modal shows all course details
- [ ] Modal closes correctly
- [ ] Clicked "Enroll" button
- [ ] Scrolled to registration section
- [ ] Course is pre-selected in dropdown

### Registration Tests
- [ ] Filled out registration form
- [ ] Form validation works (required fields)
- [ ] Mobile number validation (10 digits)
- [ ] Email validation
- [ ] Selected a course
- [ ] Submitted form
- [ ] Loading animation showed
- [ ] Thank you section appeared
- [ ] Student ID was generated
- [ ] Course name displayed
- [ ] Price displayed
- [ ] Checked Google Sheets > Students tab
- [ ] Student data saved correctly
- [ ] Student ID format is correct (TFIYYYY...)

### Certificate Verification Tests
- [ ] Entered valid Student ID (from Sheets)
- [ ] Entered correct mobile number
- [ ] Clicked Verify
- [ ] Certificate shows as valid (if issued)
- [ ] Certificate details displayed
- [ ] Tested with wrong Student ID
- [ ] Error message displayed correctly
- [ ] Tested with wrong mobile number
- [ ] Error message displayed correctly

### Student Verification Tests
- [ ] Entered valid Student ID
- [ ] Clicked Verify
- [ ] Student details displayed
- [ ] Status shows correctly
- [ ] Tested with invalid Student ID
- [ ] Error message displayed

### ID Card Tests
- [ ] Entered valid Student ID
- [ ] Clicked Generate ID Card
- [ ] ID card displayed
- [ ] Student name shows
- [ ] Course shows
- [ ] Student ID shows
- [ ] Valid till date shows
- [ ] Clicked Print ID Card
- [ ] Print dialog opened
- [ ] ID card formatted correctly for print

### Responsive Design Tests
- [ ] Opened website on mobile phone
- [ ] Layout adapted correctly
- [ ] Mobile menu works
- [ ] Touch targets are large enough
- [ ] Opened on tablet
- [ ] Layout adapted correctly
- [ ] Opened on different screen sizes
- [ ] No horizontal scrolling
- [ ] Text is readable

### Performance Tests
- [ ] Website loads quickly (< 3 seconds)
- [ ] Images load without delay
- [ ] No JavaScript errors in console
- [ ] Smooth animations play correctly

---

## 🎨 Customization Checklist

### Institute Branding
- [ ] Updated logo (if custom logo)
- [ ] Updated institute name in Hindi
- [ ] Updated color scheme (if needed)
- [ ] Updated fonts (if needed)

### Content Updates
- [ ] Updated institute description
- [ ] Updated mission statement
- [ ] Updated vision statement
- [ ] Updated director message
- [ ] Updated director photo
- [ ] Updated Islamic quotes (if needed)

### Contact Information
- [ ] Verified phone number is correct
- [ ] Verified email address is correct
- [ ] Verified address is correct
- [ ] Updated Google Maps location
- [ ] Updated working hours

---

## 🔐 Security & Privacy

- [ ] Google Sheets sharing settings reviewed
- [ ] Only authorized people can edit Sheets
- [ ] Apps Script deployment is secure
- [ ] No sensitive data exposed in frontend code
- [ ] Student IDs are unique
- [ ] File upload security (if implemented)

---

## 📚 Documentation

- [ ] Read DEPLOYMENT_GUIDE.md
- [ ] Read README.md
- [ ] Saved important URLs:
  - [ ] Google Sheet URL
  - [ ] Google Drive folder URL
  - [ ] Apps Script editor URL
  - [ ] Deployed Web App URL
  - [ ] Website URL
  - [ ] Backup location

---

## 🚀 Launch Checklist

### Pre-Launch
- [ ] All tests passed
- [ ] All customizations completed
- [ ] All data verified
- [ ] Backup created of all data
- [ ] Team is trained on managing the system

### Launch Day
- [ ] Website URL shared with students
- [ ] Contact information verified
- [ ] Registration process tested with real user
- [ ] Social media posts prepared
- [ ] Marketing materials ready

### Post-Launch
- [ ] Monitoring website performance
- [ ] Checking for registrations
- [ ] Responding to inquiries
- [ ] Collecting feedback
- [ ] Making improvements as needed

---

## 📞 Support Information

**Technical Support:**
- Email: techilyfly@gmail.com
- Phone: +91 8825164657

**Important URLs:**
- Google Sheet: [Paste URL here]
- Google Drive: [Paste URL here]
- Apps Script: [Paste URL here]
- Website: [Paste URL here]

---

## ✨ Congratulations!

If all items in this checklist are completed, your Techily Fly Institute website is ready to launch! 🎉

**Remember:**
- Keep this checklist for reference
- Regularly backup your data
- Monitor registrations daily
- Update course content regularly
- Provide excellent student support

---

**Last Updated:** 2024
**Version:** 1.0