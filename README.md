# Google Workspace Admin Dashboard

A modern, clean admin dashboard UI inspired by Google Workspace, built with React, TypeScript, Tailwind CSS, and shadcn/ui components.

## Features

### 🎯 Core Pages
- **Dashboard** - Overview with stats, active services, security status, and notifications
- **Domain Management** - Manage domains, DNS verification, DKIM/SPF/DMARC settings  
- **User Management** - User table with roles, statuses, 2FA indicators, and search
- **Storage Drive** - File management with grid/list views, folder navigation, and storage usage
- **Security Settings** - Configure authentication, email security, and access controls

### 🎨 Design Features
- Clean Google Workspace-inspired design
- Responsive layout with sidebar + topbar navigation
- Modern card-based UI with subtle shadows
- Professional color scheme (whites, grays, blues)
- Mobile-friendly responsive design

### 🛠 Technical Stack
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **shadcn/ui** component library
- **Lucide React** for icons
- **React Router** for navigation
- **Radix UI** primitives for accessibility

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone/Download the project**
   ```bash
   cd g_suit
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## Project Structure

```
g_suit/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Layout.tsx       # Main layout wrapper
│   │   │   ├── Sidebar.tsx      # Left navigation sidebar
│   │   │   └── Topbar.tsx       # Top header with search
│   │   └── ui/                  # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── table.tsx
│   │       ├── progress.tsx
│   │       ├── badge.tsx
│   │       ├── alert-dialog.tsx
│   │       └── input.tsx
│   ├── data/
│   │   └── mockData.ts          # Sample data for all features
│   ├── lib/
│   │   └── utils.ts             # Utility functions
│   ├── pages/
│   │   ├── Dashboard.tsx        # Main dashboard page
│   │   ├── DomainManagement.tsx # Domain verification & DNS
│   │   ├── UserManagement.tsx   # User administration
│   │   ├── StorageDrive.tsx     # File management interface
│   │   └── SecuritySettings.tsx # Security configuration
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── App.tsx                  # Main app with routing
│   ├── index.tsx                # React entry point
│   └── index.css                # Global styles + Tailwind
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Features Showcase

### 📊 Dashboard
- Domain verification status
- User metrics with progress bars  
- Storage usage indicators
- Active Google services (Gmail, Drive, Docs, Meet)
- Security compliance overview (2FA, DKIM, SPF, DMARC)
- Recent notifications panel

### 🌐 Domain Management
- Domain status table (Verified, Pending, Unverified)
- DNS verification instructions with copy-to-clipboard
- Email security configuration (DKIM, SPF, DMARC)
- MX record setup guidance
- Visual status indicators

### 👥 User Management  
- Searchable user table
- Role management (Admin, Member)
- Status tracking (Active, Suspended)
- 2FA status indicators
- User creation and actions
- Statistics cards

### 💾 Storage Drive
- File and folder listing
- Grid and list view modes
- Sidebar navigation (My Files, Shared, Trash)
- Storage usage progress
- File type icons and metadata
- Sharing indicators

### 🔒 Security Settings
- Authentication controls (2FA)
- Email security (DKIM, SPF, DMARC)
- Access management (SSO)
- Recent login activity
- Connected applications (OAuth/SAML)
- Security score overview

## Customization

### Colors
The design uses a clean, professional palette. Main colors can be customized in `tailwind.config.js` and `src/index.css`.

### Mock Data
All sample data is in `src/data/mockData.ts`. Replace with real API calls for production use.

### Components
All UI components are modular and reusable. Located in `src/components/ui/` following shadcn/ui patterns.

### Routing
Add new pages by:
1. Creating component in `src/pages/`
2. Adding route in `src/App.tsx`
3. Adding navigation item in `src/components/layout/Sidebar.tsx`

## Browser Support
- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## License
MIT License - feel free to use for personal and commercial projects.

## Support
For issues or questions, please check the component documentation or create an issue in the repository.