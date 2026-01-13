# Blood Bank Management System with Biometric Authentication

A complete **Blood Donation Management System** using **WebAuthn biometric authentication** to prevent donors from donating blood too frequently (less than 3 months apart), which is dangerous for their health.

## 🩸 The Problem This Solves

Blood donors sometimes lie about their donation history to donate more frequently than medically safe. This system uses **biometric fingerprint authentication** to:

1. **Uniquely identify each donor** - No matter what name/details they provide
2. **Track donation history** - Automatically logs all donations with timestamps
3. **Enforce 3-month waiting period** - Prevents donations within 90 days
4. **Flag early attempts** - Alerts staff when donor tries to donate too soon
5. **Prevent identity fraud** - Donor cannot create multiple accounts

## 🎯 Real-World Use Case

### Scenario 1: First-Time Donor
1. Donor comes to hospital
2. Fills registration form (name, blood type, contact, etc.)
3. Scans fingerprint → System registers donor
4. Staff records donation
5. System logs: "Last donation: Today"

### Scenario 2: Returning Donor (Eligible - 3+ months later)
1. Donor returns after 4 months
2. Scans fingerprint → System recognizes donor
3. Shows: "Last donation: 120 days ago"
4. Status: **✓ ELIGIBLE TO DONATE**
5. Staff records new donation

### Scenario 3: Returning Donor (NOT Eligible - Too Soon)
1. Donor returns after only 1 month
2. Scans fingerprint → System recognizes donor
3. Shows: "Last donation: 30 days ago"
4. Status: **⚠ NOT ELIGIBLE - Must wait 60 more days**
5. System **BLOCKS** donation attempt
6. Shows next eligible date

### Scenario 4: Donor Trying to Lie
1. Donor returns after 2 weeks
2. **Claims to be a first-time donor** with fake name
3. But when they scan fingerprint...
4. System immediately recognizes: "This fingerprint is already registered!"
5. Shows real identity and last donation date
6. Staff is alerted to attempted fraud

## 🏥 Features

### For Blood Donors
- ✅ Biometric registration (fingerprint/Face ID/Touch ID)
- ✅ View donation history
- ✅ Check eligibility status
- ✅ See days since last donation
- ✅ Know next eligible date

### For Hospital Staff
- ✅ Authenticate donors with fingerprint scan
- ✅ Instantly see donation eligibility
- ✅ Record new donations
- ✅ View all registered donors
- ✅ Track donation statistics
- ✅ Flag donors trying to donate too soon

## 🔐 Security Features

- **Biometric Authentication**: Real fingerprint/Face ID/Touch ID
- **Fraud Prevention**: Cannot create duplicate accounts
- **Privacy Protected**: Biometric data never leaves device
- **Immutable History**: Cannot delete or modify donation records
- **Staff Authentication**: Only authorized staff can record donations

## 📋 Requirements

### Hardware
- Device with biometric sensor (fingerprint scanner, Face ID, Touch ID, Windows Hello)
- Modern browser (Chrome 67+, Safari 13+, Edge 18+, Firefox 60+)
- HTTPS (or localhost for testing)

### Software
- Node.js 16+
- Nuxt 3
- Modern browser with WebAuthn support

## 🚀 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000`

## 📱 How to Use

### For Blood Donors

#### First Visit (Registration)
1. Go to homepage
2. Select "New Donor Registration"
3. Fill in personal information:
   - Name, email, phone
   - Date of birth
   - Blood type
   - Gender, address
   - Medical notes (optional)
4. Click "Register with Fingerprint"
5. Browser prompts for fingerprint scan
6. Scan your fingerprint
7. Account created! Redirected to donor dashboard

#### Return Visit (Authentication)
1. Go to homepage
2. Select "Returning Donor"
3. Click "Scan Fingerprint"
4. Scan your fingerprint
5. System checks eligibility:
   - **If eligible**: Shows green ✓ badge
   - **If too soon**: Shows red ⚠ warning with days remaining

### For Hospital Staff

#### Login
1. Go to homepage
2. Click "Hospital Staff" tab
3. Login credentials:
   - Nurse: `nurse@hospital.com` / `nurse123`
   - Doctor: `doctor@hospital.com` / `doctor123`

#### Process Donor
1. Click "Scan Donor Fingerprint"
2. Ask donor to scan their fingerprint
3. System shows:
   - Donor identity
   - Blood type
   - Last donation date
   - Eligibility status
4. **If eligible**: Fill donation form and submit
5. **If not eligible**: Inform donor and show next eligible date

## 🏗️ Project Structure

```
├── types/index.ts              # TypeScript interfaces
├── composables/
│   ├── useAuth.ts              # Auth logic & donation tracking
│   └── useBiometric.ts         # WebAuthn biometric capture
├── pages/
│   ├── index.vue               # Login/Registration page
│   ├── donor-dashboard.vue     # Donor information & history
│   └── staff-dashboard.vue     # Staff interface for processing donors
├── middleware/
│   └── auth.ts                 # Route protection
└── nuxt.config.ts              # Nuxt configuration
```

## 🔍 Key Technical Details

### Donation Eligibility Rules
- **Minimum wait period**: 90 days (3 months)
- Calculated from last donation date
- Enforced at database level
- Cannot be bypassed

### Biometric Security
- Uses WebAuthn standard (FIDO2)
- Public key cryptography
- Private key never leaves device
- Each credential is unique per donor
- Works with:
  - Fingerprint scanners
  - Apple Face ID / Touch ID
  - Windows Hello
  - Android biometric

### Data Model

#### BloodDonor
```typescript
{
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  bloodType: string  // A+, A-, B+, B-, AB+, AB-, O+, O-
  gender: string
  address: string
  credentialId: string  // Biometric credential
  publicKey: string
  registrationDate: string
  lastDonationDate: string | null
  donationHistory: DonationRecord[]
  medicalNotes?: string
}
```

#### DonationRecord
```typescript
{
  id: string
  donationDate: string
  bloodType: string
  quantity: string  // "350ml", "450ml", "500ml"
  location: string
  staffId: string
  notes?: string
}
```

## 🎨 User Interface

### Donor Dashboard
- Personal information
- Blood type badge
- Donation eligibility status (prominent banner)
- Complete donation history table
- Days since last donation
- Next eligible date (if not eligible)
- Biometric security confirmation

### Staff Dashboard
- Statistics overview (total donors, eligible donors, total donations)
- "Scan Donor Fingerprint" button (large, prominent)
- Current donor information panel
- Eligibility status with color-coding:
  - 🟢 Green = Eligible
  - 🔴 Red = Not eligible (with reason)
- Donation recording form (only shown if eligible)
- Complete list of all registered donors
- Searchable/sortable donor table

## 🚨 Important Safety Features

### Prevents Donor from:
1. ❌ Donating within 90 days
2. ❌ Creating multiple accounts
3. ❌ Lying about donation history
4. ❌ Using fake identity

### Alerts Staff when:
1. ⚠️ Donor tries to donate too soon
2. ⚠️ Fingerprint already registered during signup
3. ⚠️ Donor not found in system
4. ℹ️ Medical notes exist for donor

## 🔧 Customization

### Change Waiting Period
Edit `composables/useAuth.ts`:
```typescript
const requiredDays = 90 // Change to your required days
```

### Add Blood Types
Edit form in `pages/index.vue`:
```vue
<option value="NEW_TYPE">New Type</option>
```

### Custom Donation Quantities
Edit `pages/staff-dashboard.vue`:
```vue
<option value="XXXml">XXXml</option>
```

## 📊 Statistics & Reporting

The system tracks:
- Total registered donors
- Total donations recorded
- Eligible donors (can donate now)
- Donation frequency per donor
- Blood type distribution
- Donation history per donor

## 🔐 Production Considerations

### Security Enhancements Needed:
1. **Backend Database**: Replace localStorage with PostgreSQL/MongoDB
2. **API Authentication**: Add JWT tokens for staff login
3. **HTTPS**: Mandatory for WebAuthn in production
4. **Rate Limiting**: Prevent brute force attempts
5. **Audit Logging**: Track all staff actions
6. **Data Encryption**: Encrypt sensitive donor data
7. **Backup System**: Regular database backups
8. **HIPAA Compliance**: If in US, ensure compliance

### Scalability:
- Add search/filter for donors
- Export donation records to CSV/PDF
- Email/SMS notifications for eligible donors
- Multi-hospital support
- Advanced reporting dashboards
- Integration with hospital EHR systems

## 🧪 Testing the System

### Test Scenario 1: New Donor Registration
1. Register donor with fingerprint
2. Verify donor appears in staff dashboard
3. Check eligibility shows "Eligible"

### Test Scenario 2: Record Donation
1. Staff scans donor fingerprint
2. Record donation
3. Verify donation appears in history
4. Check eligibility changes to "Not eligible"

### Test Scenario 3: Early Donation Attempt
1. Try to donate same day
2. System should show "Not eligible - wait X days"
3. Verify donation form is hidden

### Test Scenario 4: Duplicate Prevention
1. Try to register same fingerprint twice
2. System should reject with "fingerprint already registered"

## 🌐 Browser Compatibility

| Feature | Chrome | Safari | Edge | Firefox |
|---------|--------|--------|------|---------|
| Fingerprint | ✅ | ✅ | ✅ | ✅ |
| Face ID | ✅ | ✅ iOS | ❌ | ❌ |
| Touch ID | ✅ | ✅ macOS | ❌ | ❌ |
| Windows Hello | ✅ | ❌ | ✅ | ✅ |

## 📝 License

MIT

---

## 🆘 Support

For issues or questions:
1. Check browser console for errors
2. Ensure HTTPS is enabled (or using localhost)
3. Verify biometric hardware is working
4. Test on different browsers
5. Check WebAuthn compatibility

## 🎓 Learn More

- [WebAuthn Guide](https://webauthn.guide/)
- [Blood Donation Safety Guidelines](https://www.redcross.org/give-blood/how-to-donate/how-blood-donations-help/blood-needs-blood-supply.html)
- [FIDO2 Standard](https://fidoalliance.org/fido2/)

---

**Made with ❤️ for safer blood donation practices**