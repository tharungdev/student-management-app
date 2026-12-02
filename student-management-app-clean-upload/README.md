# StudentHub — Student Registration & Management App

A responsive student management app built with React.js for the Codomax Digital Week 2 internship task.

## Features
- Register a student with name, email, phone, course, year and status
- View student records in a responsive directory
- Search by name, email, phone or course
- Filter students by course
- Edit and delete student records
- Form validation for required fields, email and phone
- Dashboard summary cards
- Saves records in browser `localStorage` (data remains in the same browser)

## Run locally
You need Node.js installed.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Build for deployment
```bash
npm run build
npm run preview
```

## Deploy on Netlify
1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Connect the GitHub repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy.

## GitHub
Create a repository such as `student-management-app` and upload the project files (not the ZIP itself after extracting).

## Note
This demo stores data locally in your browser. It does not use a cloud database or authentication.
