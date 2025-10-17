# Webex Control Hub Dashboard

A comprehensive React dashboard for Webex Control Hub device management built with Tailwind CSS and featuring a modern light blue and purple color scheme.

## 🚀 Features

### 📊 Overview Dashboard
- **Real-time Statistics**: Total workspaces, devices, issues, and active meetings
- **Interactive Cards**: Color-coded metrics with icons from Heroicons
- **Responsive Grid Layout**: Adapts to different screen sizes

### 🏢 Workspaces Management
- **Comprehensive Table**: Name, type, location, status, score, and device count
- **Advanced Filtering**: Filter by location and workspace type
- **Status Indicators**: Color-coded badges (Good/Warning/Issues)
- **Health Scoring**: Visual progress bars showing workspace scores (0-1 scale)
- **Bulk Actions**: Manage multiple workspaces simultaneously
- **Search Functionality**: Real-time search across workspace names and locations

### 💻 Devices Monitoring
- **Device Inventory**: Product, status, platform, location, and version tracking
- **Platform Support**: RoomOS and Microsoft Teams Room (MTR) platforms
- **Status Monitoring**: Online, Offline, and Issues status tracking
- **Software Alerts**: Version update notifications and recommendations
- **Remote Access**: Interactive modal for device remote control

### 📈 Analytics & Insights
- **AI-powered Workspace Ranking**: Top 5 workspaces based on performance scores
- **Call Quality Metrics**: Poor quality meetings, total calls, duration, and success rates
- **Workspace Utilization**: Usage percentages for different workspace types
- **Energy Savings**: Monthly savings tracking and cost analysis

### ⚙️ Quick Actions Panel
- **Remote Device Access**: Direct device control interface
- **Troubleshooting Tools**: Diagnostic and issue resolution tools
- **Workspace Configuration**: Settings management for workspaces
- **Integration Settings**: Third-party service management

### 📱 Responsive Design
- **Mobile Navigation**: Collapsible hamburger menu for mobile devices
- **Adaptive Layouts**: Tables and cards that work on all screen sizes
- **Touch-friendly**: Optimized for touch interactions on mobile devices

## 🎨 Design System

### Color Palette
- **Primary Background**: Light blue (`bg-blue-50`)
- **Primary Accent**: Purple (`bg-purple-500/600`)
- **Status Colors**:
  - Green: Good/Online status
  - Yellow: Warning status
  - Red: Issues status
  - Gray: Offline status

### Typography & Spacing
- Clean, modern typography with proper hierarchy
- Consistent spacing using Tailwind's spacing scale
- Responsive text sizes for different screen sizes

## 🛠️ Technical Stack

- **React 19.1.1**: Modern React with hooks
- **Tailwind CSS 4.1.14**: Utility-first CSS framework
- **Heroicons**: Beautiful SVG icons
- **Vite**: Fast build tool and dev server

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dashboard1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── App.jsx                    # Main dashboard component
├── App.css                    # App-specific styles
├── main.jsx                   # React entry point
├── index.css                  # Global styles with Tailwind
├── components/                # Reusable React components
│   ├── index.jsx             # Component exports
│   ├── Header.jsx            # Navigation and header
│   ├── Sidebar.jsx           # Side navigation menu
│   ├── StatsCards.jsx        # Overview statistics cards
│   ├── WorkspacesTable.jsx   # Workspaces management table
│   ├── DevicesTable.jsx      # Devices monitoring table
│   ├── AnalyticsDashboard.jsx # Analytics and insights
│   ├── QuickActions.jsx      # Settings quick actions
│   └── RemoteAccessModal.jsx # Remote device access modal
├── utils/                     # Shared utilities and constants
│   ├── constants.jsx         # Mock data and configuration
│   └── helpers.jsx           # Helper functions
└── assets/                    # Static assets
```

## 🔧 Key Components

### Component Architecture
The dashboard is built with a modular component architecture for better maintainability and reusability:

#### Core Components
1. **Header.jsx**: Top navigation bar with search and mobile menu toggle
2. **Sidebar.jsx**: Left sidebar navigation with menu items and quick stats
3. **StatsCards.jsx**: Overview statistics with icons and metrics
4. **WorkspacesTable.jsx**: Workspace management with filtering and actions
5. **DevicesTable.jsx**: Device monitoring with remote access capabilities
6. **AnalyticsDashboard.jsx**: Analytics widgets and insights
7. **QuickActions.jsx**: Settings and administrative tools
8. **RemoteAccessModal.jsx**: Modal for device remote control

#### Utility Modules
- **constants.jsx**: Mock data, configuration, and static values
- **helpers.jsx**: Shared functions for status colors, filtering, and utilities

### Interactive Features
- **Modal System**: Remote device access with live controls
- **Filtering**: Real-time filtering of workspaces and devices
- **Search**: Global search across all content
- **Responsive Navigation**: Mobile-friendly menu system
- **Component Isolation**: Each component handles its own state and logic

## 📊 Sample Data

The dashboard includes realistic sample data based on Webex Control Hub terminology:

- **Workspace Types**: Meeting Room, Focus, Huddle, Desk
- **Device Platforms**: RoomOS, MTR (Microsoft Teams Room)
- **Locations**: San Francisco, New York, Chicago, Austin, Seattle
- **Status Types**: Good, Warning, Issues, Online, Offline

## 🎯 Enterprise Features

- **Professional UI**: Enterprise-grade design suitable for business use
- **Comprehensive Monitoring**: Full device and workspace oversight
- **Remote Management**: Device control and troubleshooting capabilities
- **Analytics Integration**: AI-powered insights and performance tracking
- **Scalable Architecture**: Built to handle large-scale deployments

## 🚀 Future Enhancements

- Real-time data integration with Webex APIs
- Advanced analytics with charts and graphs
- User authentication and role-based access
- Export functionality for reports
- Customizable dashboard widgets
- Integration with third-party monitoring tools

## 📝 License

This project is created for demonstration purposes. Please ensure compliance with Cisco's terms of service when integrating with Webex services.

## 🤝 Contributing

Feel free to submit issues and enhancement requests. This dashboard serves as a foundation for building comprehensive Webex Control Hub management interfaces.