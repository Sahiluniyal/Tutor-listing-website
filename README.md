# Teacher/Tutor Listing Website

A modern, responsive Teacher/Tutor Listing Website built with **React.js** and **Tailwind CSS**. This application demonstrates full frontend CRUD operations with a clean, professional UI and includes advanced features like filtering, search, pagination, sorting, and dark mode.

## 🌟 Features

### Core Features
- **Home Page**: Hero section with call-to-action, feature highlights, stats, and about section
- **Teacher Listing Page**: Browse all teachers with responsive card layout
- **Teacher Detail Page**: View complete teacher profile with contact information
- **CRUD Operations**:
  - ✅ Create: Add new teacher profiles with form validation
  - ✅ Read: View all teachers and individual teacher details
  - ✅ Update: Edit existing teacher profiles with pre-filled data
  - ✅ Delete: Remove teacher profiles with confirmation prompt
- **Contact Page**: Contact form with validation and success message

### Advanced Features
- 🔍 **Search**: Text search by teacher name
- 🎯 **Filters**: Filter by subject, location, and minimum experience
- 📄 **Pagination**: Navigate through teacher listings (6 per page)
- 🔄 **Sorting**: Sort by name, experience, rating, or price
- 🌙 **Dark Mode**: Toggle between light and dark themes
- 💾 **LocalStorage**: All data persists in browser storage
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile

### Design & UX
- Clean, modern, and professional UI
- Smooth transitions and animations
- Consistent color scheme and typography
- Custom scrollbar styling
- Loading states and empty states
- Form validation with error messages
- Confirmation dialogs for destructive actions

## 🚀 Technologies Used

- **React.js** (v18.3) - UI library with functional components and hooks
- **React Router DOM** (v6.26) - Client-side routing
- **Tailwind CSS** (v3.4) - Utility-first CSS framework
- **Vite** (v5.4) - Fast development server and build tool
- **LocalStorage API** - Data persistence

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

## 🛠️ Installation & Setup

1. **Clone or navigate to the project directory**:
   ```bash
   cd TutorListing
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```
   
   This will install all required packages including React, React Router, Tailwind CSS, and Vite.

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   
   The application will start at `http://localhost:5173`

4. **Open your browser** and navigate to the local server URL shown in the terminal.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 📁 Project Structure

```
TutorListing/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable components
│   │   ├── Navbar.jsx      # Navigation bar with dark mode toggle
│   │   ├── Footer.jsx      # Footer component
│   │   └── TeacherCard.jsx # Teacher card component
│   ├── pages/              # Page components
│   │   ├── Home.jsx        # Home page with hero and features
│   │   ├── TeacherListing.jsx  # Teacher listing with filters
│   │   ├── TeacherDetail.jsx   # Individual teacher details
│   │   ├── AddTeacher.jsx      # Add new teacher form
│   │   ├── EditTeacher.jsx     # Edit teacher form
│   │   └── Contact.jsx         # Contact page
│   ├── utils/              # Utility functions
│   │   └── mockData.js     # Mock data and CRUD operations
│   ├── App.jsx             # Main app component with routing
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles with Tailwind
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
├── vite.config.js          # Vite configuration
└── README.md               # Project documentation
```

## 💡 Usage Guide

### Adding a Teacher
1. Click "Add Teacher" in the navigation bar
2. Fill in all required fields (marked with *)
3. Submit the form - the new teacher will appear in the listing

### Viewing Teachers
1. Navigate to "Teachers" page
2. Use search bar to find teachers by name
3. Apply filters for subject, location, or experience
4. Sort results by name, experience, rating, or price
5. Click "View Profile" on any teacher card for details

### Editing a Teacher
1. On the teacher listing or detail page, click "Edit"
2. Modify the form fields
3. Save changes - updates persist in localStorage

### Deleting a Teacher
1. Click "Delete" on any teacher card or detail page
2. Confirm the deletion in the popup dialog
3. Teacher is removed from the listing

### Using Dark Mode
- Click the sun/moon icon in the navigation bar
- Theme preference is saved in localStorage

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      },
    },
  },
}
```

### Mock Data
Modify `src/utils/mockData.js` to change initial teacher data or add more fields.

### Pagination
Change `teachersPerPage` in `TeacherListing.jsx` to adjust items per page.

## 🔒 Data Persistence

All data is stored in browser's localStorage:
- Teacher profiles
- Dark mode preference

**Note**: Clearing browser data will reset all information.

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🐛 Known Issues

- LocalStorage has a 5-10MB limit depending on the browser
- No backend integration (frontend only)

## 🚀 Future Enhancements

- Backend API integration
- User authentication
- Review and rating system
- Real-time availability calendar
- Email notifications
- Advanced search with multiple criteria
- Teacher profile photos upload
- Payment integration

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Developer

Built as a demonstration of modern React.js development practices with Tailwind CSS.

## 🙏 Acknowledgments

- React.js team for the amazing library
- Tailwind CSS for the utility-first approach
- Vite for the fast development experience

---

**Need Help?** Open an issue or contact us through the Contact page in the application.
