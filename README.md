# VisionScreen Pro - Digital Vision Screening & Pre-Diagnostic Tool

A comprehensive web application that enables patients to perform self-administered vision screening tests from home, using advanced eye tracking and pupil response measurements. The system generates professional triage reports for clinics to review before appointments.

## 🚀 Features

### For Patients
- **Comprehensive Vision Tests**
  - Visual Acuity Test (Digital Snellen Chart)
  - Color Blindness Test (Ishihara Plates)
  - Contrast Sensitivity Test
  - Amsler Grid Test for Macular Degeneration
  - Near/Far Vision Assessment
  
- **Advanced Camera Features**
  - Real-time eye movement tracking
  - Pupil response measurement
  - Blink rate analysis
  - Eye alignment detection

- **Professional Reports**
  - Automated PDF triage reports
  - Test results with visualizations
  - AI-powered recommendations
  - Direct submission to clinics

### For Clinics
- **Dashboard Features**
  - Incoming patient reports queue
  - Patient screening history
  - Appointment scheduling integration
  - Report annotation tools

## 🛠 Technology Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, React
- **UI Components**: shadcn/ui with Tailwind CSS
- **Authentication**: NextAuth.js
- **Database**: PostgreSQL with Prisma ORM
- **Computer Vision**: TensorFlow.js, MediaPipe
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod

## 📋 Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Git

## 🔧 Installation & Setup

1. **Clone the repository**
   ```bash
   cd eye-screening
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/eye_screening"

   # NextAuth
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here-change-in-production

   # AWS S3 (Optional - for report storage)
   AWS_ACCESS_KEY_ID=your-aws-access-key
   AWS_SECRET_ACCESS_KEY=your-aws-secret-key
   AWS_REGION=us-east-1
   AWS_S3_BUCKET=eye-screening-reports

   # Email Service (Resend)
   RESEND_API_KEY=your-resend-api-key

   # Application
   APP_URL=http://localhost:3000
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npx prisma generate

   # Run database migrations
   npx prisma migrate dev
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to see the application.

## 🏗 Project Structure

```
eye-screening/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── (auth)/            # Authentication pages
│   │   ├── (dashboard)/       # Protected dashboard routes
│   │   ├── api/               # API routes
│   │   └── layout.tsx         # Root layout
│   ├── components/            # React components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── vision-tests/     # Test components
│   │   └── camera/           # Camera components
│   ├── lib/                  # Utilities
│   │   ├── vision/           # Vision processing
│   │   ├── db/              # Database utilities
│   │   └── auth/            # Authentication config
│   ├── services/             # Business logic
│   └── types/                # TypeScript types
├── prisma/                   # Database schema
└── public/                   # Static assets
```

## 🚦 Getting Started

### For Patients

1. **Sign Up**: Create a new account as a patient
2. **Complete Profile**: Add your medical history and contact information
3. **Take Tests**: Choose from various vision screening tests
4. **View Results**: Get instant results and downloadable reports
5. **Share with Clinic**: Send reports directly to your eye care provider

### For Clinic Staff

1. **Sign Up**: Register as clinic staff with your clinic details
2. **Access Dashboard**: View incoming patient reports
3. **Review Reports**: Analyze patient test results
4. **Schedule Appointments**: Contact patients for follow-up visits

## 📱 Vision Tests Available

1. **Visual Acuity Test** (5-10 min)
   - Measures vision sharpness
   - Digital Snellen chart
   - Tests each eye separately

2. **Color Vision Test** (3-5 min)
   - Ishihara plate tests
   - Detects color blindness
   - Multiple plate variations

3. **Contrast Sensitivity** (5-7 min)
   - Low contrast object detection
   - Multiple frequency levels
   - Important for night vision

4. **Amsler Grid Test** (2-3 min)
   - Screens for macular degeneration
   - Detects vision distortions
   - Quick and simple

5. **Comprehensive Screening** (20-30 min)
   - All tests combined
   - Eye tracking analysis
   - Complete vision profile

## 🔒 Security & Compliance

- HIPAA compliance ready
- End-to-end encryption for sensitive data
- Secure file storage
- Regular security audits
- GDPR compliance for EU users

## 🛠 Development

### Running Tests
```bash
npm run test
```

### Building for Production
```bash
npm run build
npm start
```

### Database Management
```bash
# View database in Prisma Studio
npx prisma studio

# Create new migration
npx prisma migrate dev --name your_migration_name

# Reset database
npx prisma migrate reset
```

## 📝 API Documentation

The application uses Next.js API routes. Main endpoints:

- `POST /api/auth/register` - User registration
- `POST /api/auth/[...nextauth]` - Authentication
- `GET /api/tests` - Get user's vision tests
- `POST /api/tests` - Create new test
- `GET /api/reports` - Get test reports
- `POST /api/reports` - Generate new report

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- shadcn/ui for the beautiful component library
- TensorFlow.js team for browser-based ML
- MediaPipe for face detection capabilities
- Next.js team for the amazing framework

## 📞 Support

For support, email support@visionscreenpro.com or join our Slack channel.

---

Built with ❤️ for better eye health accessibility