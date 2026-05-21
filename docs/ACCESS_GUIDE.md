# Campus Connect: Access & Testing Guide

This guide explains how to access and test the various role-based dashboards in the Campus Connect platform.

## 1. Creating your First Account
To start, visit the [Signup Page](/signup) and create a new account.
- **Default Role**: All new signups are automatically assigned the `Student` role.
- **Default Status**: Accounts are set to `Active` by default for prototyping ease.

## 2. Testing Different Roles
Since this is a secure system, roles are enforced via Firestore. To test a specific role (e.g., Admin or Faculty), you need to update your user profile in the database.

### Step-by-Step Instructions:
1. **Sign Up**: Create an account with your preferred email (e.g., `admin@test.com`).
2. **Open Firestore**: Go to your Firebase Project console and open the Firestore Database.
3. **Find your User**: Look in the `users` collection for the document matching your account email.
4. **Edit the `role` field**: Change the `role` value to one of the following exactly (case-sensitive):
   - `Student`
   - `Faculty`
   - `Admin`
   - `SuperAdmin`
   - `Placement Officer`
   - `Society Head`
   - `Events Organizer`
   - `Library Head`
5. **Add Society Name (Optional)**: If you set your role to `Society Head`, also add a `societyName` field (e.g., `Google Developer Group`) to ensure your dashboard loads correctly.
6. **Log In**: Go to the [Login Page](/login) and sign in. You will be automatically redirected to your role's specific dashboard.

## 3. Dashboard Directory
If you are logged in with the correct role, you can also navigate directly to these routes:

- **Student**: `/dashboard`
- **Faculty**: `/faculty-dashboard`
- **Admin**: `/admin-dashboard`
- **SuperAdmin**: `/super-admin-dashboard`
- **Placement**: `/placement-officer-dashboard`
- **Society Head**: `/society-head-dashboard`
- **Events Organizer**: `/events-organizer-dashboard`
- **Library Head**: `/library-head-dashboard`

## 4. Troubleshooting
- **Permission Denied**: Ensure your `status` in Firestore is set to `Active`.
- **Wrong Dashboard**: Double-check the spelling of the `role` field in Firestore.
- **Login Failed**: Ensure you are using the correct email and password combination created during signup.
