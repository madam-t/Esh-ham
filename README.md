# Esh-Ham Group Website

A modern, high-fidelity MVP website for Esh-Ham Group featuring a gateway concept that separates two distinct business models: Business Consultants and Cash Loans.

## Features

### Gateway Landing Page
- Clean, modern design with corporate aesthetic
- Split-screen layout for service selection
- Social proof with client statistics and logos
- Responsive design for all devices

### Business Consultants Portal
- Comprehensive pricing packages with detailed features
- Services grid showcasing all business offerings
- Founder profile section highlighting expertise
- Professional contact and consultation booking

### Cash Loans Portal
- Interactive loan calculator
- Clear requirements checklist
- Mock loan application form
- Same-day approval messaging with 29% interest rate

## Technology Stack

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Professional icon library
- **Inter Font** - Clean, modern typography

## Design Features

- **Color Palette**: Modern blue and white with Tailwind's slate scale
- **Typography**: Inter font for professional appearance
- **Layout**: Ample whitespace and clear visual hierarchy
- **Responsive**: Mobile-first design approach
- **Interactive**: Smooth transitions and hover effects

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd esh-ham-group-website
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── Gateway.js          # Landing page with service selection
│   ├── BusinessPortal.js   # Business consulting services
│   └── LoanPortal.js       # Cash loan services
├── App.js                  # Main app component with routing logic
├── index.js               # React entry point
└── index.css              # Global styles and Tailwind imports
```

## Key Components

### Gateway Component
- Hero section with service selection cards
- Statistics and social proof
- Client logos section
- Global footer with contact information

### Business Portal
- Navigation with back-to-home functionality
- Pricing packages (Standard, Full Startup, PTY Registration)
- Services grid with all business offerings
- Founder profile section
- Contact and consultation booking

### Loan Portal
- Loan application hero with key benefits
- Requirements checklist with icons
- Interactive loan calculator
- Modal loan application form
- Contact information specific to loans

## Customization

### Colors
The website uses a custom blue color palette defined in `tailwind.config.js`:
- Primary: `esh-blue-600` (#2563eb)
- Hover: `esh-blue-700` (#1d4ed8)
- Light: `esh-blue-100` (#dbeafe)

### Content Updates
- Update pricing in `BusinessPortal.js`
- Modify loan terms in `LoanPortal.js`
- Change contact information in all components
- Update founder information in `BusinessPortal.js`

### Styling
- Global styles in `src/index.css`
- Component-specific styles using Tailwind classes
- Custom button and card components defined in CSS

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images and assets
- Minimal JavaScript bundle
- CSS purging in production
- Fast loading times

## License

This project is proprietary software for Esh-Ham Group.