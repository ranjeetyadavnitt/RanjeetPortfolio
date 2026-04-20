# 📋 REQUIRED: Add Your Photo and Resume

## Step 1: Add Your Photo
1. Get a professional photo/headshot (JPG or PNG format)
2. Copy it to: `e:\sem4\webtechnologies\portfolio\public\`
3. Rename it to: `profile-photo.jpg`

**Example:**
```
From: C:\Users\HP\Downloads\my-photo.jpg
To:   e:\sem4\webtechnologies\portfolio\public\profile-photo.jpg
```

**Photo Tips:**
- Professional headshot or clear face photo
- Good lighting
- Neutral or smiling expression
- Square or portrait orientation (will be cropped to square)
- File size: 100KB - 500KB recommended

---

## Step 2: Add Your Resume (PDF)
1. Export your resume as a PDF file
2. Copy it to: `e:\sem4\webtechnologies\portfolio\public\`
3. Rename it to: `resume.pdf`

**Example:**
```
From: C:\Users\HP\Documents\ranjeet-resume.pdf
To:   e:\sem4\webtechnologies\portfolio\public\resume.pdf
```

---

## Quick Commands (Run in PowerShell or CMD)

If your files are in Downloads folder:

```powershell
# Copy photo
copy "$env:USERPROFILE\Downloads\your-photo.jpg" "e:\sem4\webtechnologies\portfolio\public\profile-photo.jpg"

# Copy resume
copy "$env:USERPROFILE\Downloads\your-resume.pdf" "e:\sem4\webtechnologies\portfolio\public\resume.pdf"
```

---

## Verify Setup

After adding the files, your `public/` folder should contain:
```
public/
├── profile-photo.jpg   ← Your photo
├── resume.pdf          ← Your resume
└── README.md
```

---

## Test It

After adding the files:
1. The dev server should auto-reload
2. You'll see your photo in the hero section with a stylish animated frame
3. Clicking "Download Resume" will download your PDF

---

## Need to Change File Names?

If you want to use different file names, update this line in `src/data/portfolioData.js`:

```javascript
photo: "/profile-photo.jpg",  // Change to your file name
```

And update the download link in `src/components/Hero.jsx` and `src/components/Resume.jsx`:

```javascript
href="/resume.pdf"  // Change to your file name
```
