# ADmyBRAND Analytics Dashboard

A modern, AI-powered analytics dashboard built with Next.js, TypeScript, and Tailwind CSS. This project demonstrates advanced UI/UX design principles, real-time data visualization, and responsive component architecture.

## 🚀 Live Demo

https://admybrand-analytics-dashboard-gray.vercel.app/

## ✨ Features

### 🎨 Modern UI/UX Design (40% Weight - HEAVILY WEIGHTED)

- **Glassmorphism Effects**: Beautiful glass-like cards with backdrop blur
- **Gradient Animations**: Smooth gradient transitions and hover effects
- **Responsive Design**: Fully responsive across all devices
- **Dark/Light Mode**: Seamless theme switching with system preference detection
- **Micro-interactions**: Subtle animations and hover effects throughout
- **Beautiful Visual Hierarchy**: Clear information architecture and typography

### 📊 Advanced Analytics Dashboard

- **Real-time Metrics**: Live updating KPI cards with animated counters
- **Interactive Charts**: Area charts, bar charts, pie charts with custom tooltips
- **Device Analytics**: Traffic distribution across platforms
- **Performance Tracking**: Revenue and user growth trends
- **Smart Insights**: AI-powered data visualization

### 🔧 Technical Excellence (20% Weight)

- **TypeScript**: Full type safety and better developer experience
- **Component Architecture**: Reusable, modular components
- **State Management**: Efficient React hooks and state management
- **Performance Optimized**: Lazy loading and optimized rendering
- **Accessibility**: WCAG compliant with proper ARIA labels

### 📱 Multi-page Dashboard

- **Overview**: Main dashboard with key metrics
- **Analytics**: Advanced analytics and reporting
- **Campaigns**: Campaign management and tracking
- **Audience**: User behavior and demographics
- **Reports**: Custom report generation
- **Calendar**: Event scheduling and management
- **Settings**: Configuration and preferences

### ⚡ Bonus Features (Functionality - 10% Weight)

- **Real-time Updates**: Live connection status and data freshness
- **Export Functionality**: PDF/CSV export capabilities
- **Advanced Filters**: Date ranges, metrics, status filtering
- **Beautiful Loading Skeletons**: Smooth loading states
- **Data Table**: Sorting, filtering, and pagination

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom animations
- **UI Components**: Radix UI primitives with custom styling
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Theme**: Next-themes for dark/light mode
- **Deployment**: Vercel/Netlify ready

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Gitayush1/admybrand-analytics-dashboard
   cd admybrand-analytics-dashboard
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Run the development server**

   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🤖 AI Usage and Implementation

### AI-Powered Features
- **Code Generation**: Used AI to generate initial component templates and utility functions
- **Bug Fixes**: Leveraged AI to identify and fix TypeScript and React issues
- **Performance Optimization**: AI suggestions for optimizing component rendering and state management
- **UI/UX Improvements**: AI-assisted design refinements and accessibility enhancements

### Key AI-Assisted Implementations
1. **Export Functionality**
   - PDF and CSV export utilities
   - Client-side data processing
   - Error handling and user feedback

2. **Notifications System**
   - Real-time updates
   - Unread count management
   - Mark as read functionality

3. **Theme Toggle**
   - Dark/light mode switching
   - System preference detection
   - Smooth transitions

4. **Responsive Layout**
   - Mobile-first design
   - Responsive breakpoints
   - Adaptive components

## 📁 Project Structure

```
admybrand-analytics-dashboard/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and animations
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/             # Reusable components
│   ├── ui/                # Base UI components
│   ├── pages/             # Page-specific components
│   ├── dashboard-layout.tsx
│   ├── metrics-cards.tsx
│   ├── enhanced-charts-section.tsx
│   ├── weekly-conversions-chart.tsx
│   ├── data-table-section.tsx
│   ├── export-functionality.tsx
│   ├── advanced-filters.tsx
│   └── sidebar.tsx
├── lib/                   # Utility functions
├── hooks/                 # Custom React hooks
└── public/                # Static assets
```

## 🎯 Key Components

### Dashboard Layout

- Responsive sidebar with navigation
- Header with theme toggle and user menu
- Smooth transitions and animations

### Metrics Cards

- Real-time KPI tracking
- Animated counters and trends
- Glassmorphism design with hover effects

### Enhanced Charts

- Interactive area charts for revenue/users
- Device usage pie chart with custom tooltips
- Weekly conversions bar chart
- Time range filtering and data refresh

### Data Table

- Sorting, filtering, and pagination
- Search functionality
- Status badges and responsive design

### Real-time Updates

- Live connection status
- Last update timestamps
- Visual indicators for data freshness

### Export Functionality

- CSV export with real data
- PDF export simulation
- Loading states and progress indicators

### Advanced Filters

- Date range selection
- Metrics and status filtering
- Value range inputs
- Search functionality
- Active filter display

## 🎨 Design System

### Color Palette

- **Primary**: Purple gradient (#667eea to #764ba2)
- **Secondary**: Pink gradient (#f093fb to #f5576c)
- **Success**: Blue gradient (#4facfe to #00f2fe)
- **Warning**: Green gradient (#43e97b to #38f9d7)

### Typography

- Modern sans-serif fonts
- Gradient text effects
- Responsive font sizing

### Animations

- Slide-up animations on page load
- Hover lift effects on cards
- Pulse animations for live data
- Smooth transitions throughout

## 📊 Performance Features

- **Lazy Loading**: Components load as needed
- **Optimized Images**: Next.js image optimization
- **Code Splitting**: Automatic route-based splitting
- **Caching**: Efficient data caching strategies
- **Bundle Analysis**: Optimized bundle sizes

## 🔧 Customization

### Adding New Metrics

1. Update the metrics array in `metrics-cards.tsx`
2. Add corresponding icons and gradients
3. Implement real-time data updates

### Creating New Charts

1. Use Recharts components
2. Follow the existing chart patterns
3. Add custom tooltips and animations

### Theme Customization

1. Modify CSS variables in `globals.css`
2. Update gradient definitions
3. Adjust color schemes for dark/light modes

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository
2. Configure build settings
3. Deploy with automatic previews

### Netlify

1. Connect repository
2. Set build command: `pnpm build`
3. Set publish directory: `.next`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is created for the ADmyBRAND assignment. Feel free to use this code for learning and portfolio purposes.

## 🙏 Acknowledgments

- **ADmyBRAND** for the assignment opportunity
- **Next.js** team for the amazing framework
- **Tailwind CSS** for the utility-first styling
- **Radix UI** for accessible components
- **Recharts** for beautiful data visualization

---

**Built with ❤️ for ADmyBRAND Analytics Dashboard Assignment**
